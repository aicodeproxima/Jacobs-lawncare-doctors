export type LeadStatus = 'new' | 'contacted' | 'quoted' | 'won' | 'lost' | 'archived';

export type Lead = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  address: string | null;
  service: string | null;
  message: string | null;
  status: LeadStatus;
  notes: string | null;
  source: string | null;
  created_at: string;
  updated_at: string;
};

export type GalleryImage = {
  id: string;
  storage_path: string;
  public_url: string;
  alt: string | null;
  sort_order: number;
  created_at: string;
};

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';

export type Booking = {
  id: string;
  lead_id: string | null;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  customer_address: string | null;
  service: string;
  scheduled_date: string;
  scheduled_time: string | null;
  duration_minutes: number | null;
  status: BookingStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
};
