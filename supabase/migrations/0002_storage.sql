-- ============================================================
-- LegalFlow AI — private document storage bucket + RLS
-- Apply AFTER 0001_init.sql (or paste both into the Supabase SQL editor).
--
-- Path convention:
--   {organization_id}/{client_id}/{uuid}-{filename}
-- Staff of the org can manage everything under their org folder.
-- A portal client can only touch files under their own client folder.
-- ============================================================

insert into storage.buckets (id, name, public)
values ('documents', 'documents', false)
on conflict (id) do nothing;

-- Staff: full access to their organization's folder.
drop policy if exists "documents_staff_rw" on storage.objects;
create policy "documents_staff_rw" on storage.objects
  for all to authenticated
  using (
    bucket_id = 'documents'
    and exists (
      select 1 from public.users u
      where u.id = auth.uid()
        and u.is_portal_user = false
        and u.organization_id::text = (storage.foldername(name))[1]
    )
  )
  with check (
    bucket_id = 'documents'
    and exists (
      select 1 from public.users u
      where u.id = auth.uid()
        and u.is_portal_user = false
        and u.organization_id::text = (storage.foldername(name))[1]
    )
  );

-- Portal client: access only their own client folder.
drop policy if exists "documents_client_rw" on storage.objects;
create policy "documents_client_rw" on storage.objects
  for all to authenticated
  using (
    bucket_id = 'documents'
    and exists (
      select 1 from public.clients c
      where c.user_id = auth.uid()
        and c.organization_id::text = (storage.foldername(name))[1]
        and c.id::text = (storage.foldername(name))[2]
    )
  )
  with check (
    bucket_id = 'documents'
    and exists (
      select 1 from public.clients c
      where c.user_id = auth.uid()
        and c.organization_id::text = (storage.foldername(name))[1]
        and c.id::text = (storage.foldername(name))[2]
    )
  );
