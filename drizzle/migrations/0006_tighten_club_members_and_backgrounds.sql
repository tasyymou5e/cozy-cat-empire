DROP POLICY IF EXISTS "Anyone can view club members" ON public.club_members;
CREATE POLICY "Signed-in players can view club members" ON public.club_members
  FOR SELECT TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE SELECT ON public.club_members FROM anon;

DROP POLICY IF EXISTS "Service role can manage backgrounds" ON storage.objects;
CREATE POLICY "Service role can manage backgrounds" ON storage.objects
  FOR ALL TO service_role
  USING (bucket_id = 'backgrounds')
  WITH CHECK (bucket_id = 'backgrounds');