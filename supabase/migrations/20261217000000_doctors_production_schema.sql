-- Application schema recovered from the live Doctors Supabase project.

CREATE EXTENSION IF NOT EXISTS pg_net WITH SCHEMA extensions;

CREATE EXTENSION IF NOT EXISTS supabase_vault WITH SCHEMA vault;

CREATE TABLE public.bookings (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    lead_id uuid,
    customer_name text NOT NULL,
    customer_phone text NOT NULL,
    customer_email text,
    customer_address text,
    service text NOT NULL,
    scheduled_date date NOT NULL,
    scheduled_time time without time zone,
    duration_minutes integer DEFAULT 60,
    status text DEFAULT 'pending'::text NOT NULL,
    notes text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.gallery_images (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    storage_path text NOT NULL,
    public_url text NOT NULL,
    alt text,
    sort_order integer DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.leads (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    phone text NOT NULL,
    email text,
    address text,
    service text,
    message text,
    status text DEFAULT 'new'::text NOT NULL,
    notes text,
    source text DEFAULT 'website'::text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE public.bookings ADD CONSTRAINT bookings_pkey PRIMARY KEY (id);

ALTER TABLE public.bookings ADD CONSTRAINT bookings_status_check CHECK ((status = ANY (ARRAY['pending'::text, 'confirmed'::text, 'completed'::text, 'cancelled'::text, 'no_show'::text])));

ALTER TABLE public.gallery_images ADD CONSTRAINT gallery_images_pkey PRIMARY KEY (id);

ALTER TABLE public.leads ADD CONSTRAINT leads_pkey PRIMARY KEY (id);

ALTER TABLE public.leads ADD CONSTRAINT leads_status_check CHECK ((status = ANY (ARRAY['new'::text, 'contacted'::text, 'quoted'::text, 'won'::text, 'lost'::text, 'archived'::text])));

ALTER TABLE public.bookings ADD CONSTRAINT bookings_lead_id_fkey FOREIGN KEY (lead_id) REFERENCES public.leads(id) ON DELETE SET NULL;

CREATE INDEX leads_status_idx ON public.leads USING btree (status);

CREATE INDEX leads_created_idx ON public.leads USING btree (created_at DESC);

CREATE INDEX gallery_order_idx ON public.gallery_images USING btree (sort_order, created_at DESC);

CREATE INDEX bookings_date_idx ON public.bookings USING btree (scheduled_date);

CREATE INDEX bookings_status_idx ON public.bookings USING btree (status);

CREATE OR REPLACE FUNCTION public.get_taken_slots(p_date date)
 RETURNS TABLE(scheduled_time time without time zone)
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select b.scheduled_time
  from public.bookings b
  where b.scheduled_date = p_date
    and b.scheduled_time is not null
    and b.status not in ('cancelled', 'no_show');
$function$;

CREATE OR REPLACE FUNCTION public.notify_new_booking()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_web3forms_key text := (select decrypted_secret from vault.decrypted_secrets where name = 'jacobs_web3forms_access_key');
  v_ntfy_topic text := (select decrypted_secret from vault.decrypted_secrets where name = 'jacobs_ntfy_topic');
  v_subject text;
  v_body text;
  v_time text;
begin
  v_time := case when new.scheduled_time is not null then ' @ ' || to_char(new.scheduled_time, 'HH12:MI AM') else '' end;
  v_subject := 'New Booking: ' || new.customer_name || ' — ' || new.service;

  v_body := format(
    E'New Booking Request\n\nService: %s\nDate: %s%s\n\nName: %s\nPhone: %s\nEmail: %s\nAddress: %s\n\nNotes:\n%s',
    new.service,
    to_char(new.scheduled_date, 'Dy, Mon DD YYYY'),
    v_time,
    new.customer_name,
    new.customer_phone,
    coalesce(new.customer_email, '—'),
    coalesce(new.customer_address, '—'),
    coalesce(new.notes, '—')
  );

  if nullif(v_web3forms_key, '') is not null then
    perform net.http_post(
      url := 'https://api.web3forms.com/submit',
      headers := jsonb_build_object('Content-Type', 'application/json', 'Accept', 'application/json'),
      body := jsonb_build_object(
        'access_key', v_web3forms_key,
        'subject', v_subject,
        'from_name', 'Jacobs Lawncare Doctors Booking',
        'name', new.customer_name,
        'phone', new.customer_phone,
        'email', coalesce(new.customer_email, ''),
        'address', coalesce(new.customer_address, ''),
        'service', new.service,
        'message', v_body
      )
    );
  end if;

  if nullif(v_ntfy_topic, '') is not null then
    perform net.http_post(
      url := 'https://ntfy.sh/' || v_ntfy_topic,
      headers := jsonb_build_object(
        'Title', v_subject,
        'Tags', 'calendar',
        'Priority', '4',
        'Actions', 'view, Call ' || new.customer_phone || ', tel:' || regexp_replace(new.customer_phone, '\D', '', 'g')
      ),
      body := to_jsonb(v_body)
    );
  end if;

  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.notify_new_lead()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_web3forms_key text := (select decrypted_secret from vault.decrypted_secrets where name = 'jacobs_web3forms_access_key');
  v_ntfy_topic text := (select decrypted_secret from vault.decrypted_secrets where name = 'jacobs_ntfy_topic');
  v_subject text;
  v_body text;
begin
  v_subject := 'New Quote Request from ' || coalesce(new.name, 'Customer') ||
               case when new.service is not null then ' — ' || new.service else '' end;

  v_body := format(
    E'New Quote Request\n\nName: %s\nPhone: %s\nEmail: %s\nAddress: %s\nService: %s\n\nMessage:\n%s',
    new.name,
    new.phone,
    coalesce(new.email, '—'),
    coalesce(new.address, '—'),
    coalesce(new.service, '—'),
    coalesce(new.message, '—')
  );

  if nullif(v_web3forms_key, '') is not null then
    perform net.http_post(
      url := 'https://api.web3forms.com/submit',
      headers := jsonb_build_object('Content-Type', 'application/json', 'Accept', 'application/json'),
      body := jsonb_build_object(
        'access_key', v_web3forms_key,
        'subject', v_subject,
        'from_name', 'Jacobs Lawncare Doctors Website',
        'name', new.name,
        'phone', new.phone,
        'email', coalesce(new.email, ''),
        'address', coalesce(new.address, ''),
        'service', coalesce(new.service, ''),
        'message', coalesce(new.message, '')
      )
    );
  end if;

  if nullif(v_ntfy_topic, '') is not null then
    perform net.http_post(
      url := 'https://ntfy.sh/' || v_ntfy_topic,
      headers := jsonb_build_object(
        'Title', v_subject,
        'Tags', 'moneybag',
        'Priority', '4',
        'Actions', 'view, Call ' || new.phone || ', tel:' || regexp_replace(new.phone, '\D', '', 'g')
      ),
      body := to_jsonb(v_body)
    );
  end if;

  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.set_updated_at()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
begin
  new.updated_at = now();
  return new;
end;
$function$;

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "auth all leads" ON public.leads FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "anon insert leads" ON public.leads FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "auth all gallery" ON public.gallery_images FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "public read gallery" ON public.gallery_images FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "auth all bookings" ON public.bookings FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "anon insert bookings" ON public.bookings FOR INSERT TO anon WITH CHECK (true);

REVOKE ALL ON TABLE public.bookings FROM anon;

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE public.bookings TO anon;

REVOKE ALL ON TABLE public.bookings FROM authenticated;

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE public.bookings TO authenticated;

REVOKE ALL ON TABLE public.bookings FROM service_role;

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE public.bookings TO service_role;

REVOKE ALL ON TABLE public.gallery_images FROM anon;

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE public.gallery_images TO anon;

REVOKE ALL ON TABLE public.gallery_images FROM authenticated;

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE public.gallery_images TO authenticated;

REVOKE ALL ON TABLE public.gallery_images FROM service_role;

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE public.gallery_images TO service_role;

REVOKE ALL ON TABLE public.leads FROM anon;

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE public.leads TO anon;

REVOKE ALL ON TABLE public.leads FROM authenticated;

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE public.leads TO authenticated;

REVOKE ALL ON TABLE public.leads FROM service_role;

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE public.leads TO service_role;

CREATE TRIGGER leads_set_updated_at BEFORE UPDATE ON public.leads FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER bookings_set_updated_at BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_notify_new_lead AFTER INSERT ON public.leads FOR EACH ROW EXECUTE FUNCTION notify_new_lead();

CREATE TRIGGER trg_notify_new_booking AFTER INSERT ON public.bookings FOR EACH ROW EXECUTE FUNCTION notify_new_booking();

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types) VALUES ('gallery', 'gallery', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
