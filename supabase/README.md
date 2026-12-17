# Supabase handoff

The current public site uses static gallery photos and sends quotes through Web3Forms and optional ntfy alerts. The Doctors Supabase project contains the historical leads, bookings, gallery and dashboard account. A new public-site deployment can run before the historical backend is restored.

## Fresh backend

1. Create a Supabase project in the client's account. In project authentication settings, disable public sign-ups. The historical app's RLS policies give signed-in users dashboard access.
2. Apply `migrations/20261217000000_doctors_production_schema.sql` once to the fresh project, using Supabase SQL Editor or `psql -X -v ON_ERROR_STOP=1 -1 -f supabase/migrations/20261217000000_doctors_production_schema.sql`. For `psql`, supply the target project connection settings using the normal Postgres environment or a connection service. The migration creates the app tables, functions, indexes, triggers, policies and gallery bucket using Supabase's managed Storage and Auth infrastructure.
3. Add the new project URL and anon or publishable key to the website environment. Add a server credential only if using the archived service-role helper. Create an admin through the Supabase dashboard if there is no historical account to restore.
4. For historical database-triggered notifications, enable Vault secrets `jacobs_web3forms_access_key` and `jacobs_ntfy_topic` through the Supabase Vault dashboard. The triggers skip the integration when its value is absent. These are separate from the public forms' deployment settings.

## Restore the historical data

Obtain the encrypted handoff archive and its password through separate private channels. Verify the archive against the SHA-256 provided by the sender. Restore into a fresh project before creating an admin account or entering records. The archive includes the app rows, Auth user and identity, gallery objects with their original paths, and checksums. The SQL contains customer records and the historical Auth password hash. Treat the archive and any extracted copy as confidential.

Run the following with `psql` connected to the target project using the site's Postgres credentials. Substitute the target Supabase URL with no trailing slash.

```sh
psql -X -v ON_ERROR_STOP=1 -v target_supabase_url=https://YOUR-PROJECT.supabase.co \
  -f live-app-and-auth-data.sql
```

The restore imports Auth users and identities, then leads, bookings and gallery rows. It suspends the two notification triggers during import and updates the gallery URLs for the new project. Existing client sessions need to sign in again. Use Supabase Auth to reset the transferred admin's password if needed.

Upload the files under the archive's `storage/gallery/` to the new project's `gallery` bucket, preserving their relative names and directories. The archive's `storage-sha256.json` records the expected SHA-256 for every object. Compare source and target object counts and sample the restored URLs. The captured project had 6 leads, 6 bookings, 94 gallery rows, 94 gallery objects and one Auth identity. It had no deployed Edge Functions.
