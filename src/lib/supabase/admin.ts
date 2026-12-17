import { createClient } from '@supabase/supabase-js';

/**
 * Service-role Supabase client. SERVER ONLY. Bypasses RLS.
 * Use for admin operations: gallery uploads, user creation, etc.
 */
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
