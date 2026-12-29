-- Read-only regression checks; every passed value must be true.
WITH policies AS (
  SELECT * FROM pg_policies
  WHERE schemaname = 'storage' AND tablename = 'objects'
), expected(policyname, cmd) AS (
  VALUES
    ('Public can view portfolio content', 'SELECT'),
    ('Authenticated can upload portfolio content', 'INSERT'),
    ('Authenticated can update portfolio content', 'UPDATE'),
    ('Authenticated can delete portfolio content', 'DELETE')
)
SELECT e.cmd AS rule,
  COALESCE(p.roles = ARRAY['authenticated']::name[]
    AND CASE WHEN e.cmd = 'INSERT' THEN true ELSE
      p.qual LIKE '%portfolio-content%' AND p.qual LIKE '%has_role%' AND p.qual LIKE '%auth.uid()%' AND p.qual LIKE '%''admin''%'
    END
    AND CASE WHEN e.cmd IN ('INSERT', 'UPDATE') THEN
      p.with_check LIKE '%portfolio-content%' AND p.with_check LIKE '%has_role%' AND p.with_check LIKE '%auth.uid()%' AND p.with_check LIKE '%''admin''%'
      ELSE true END, false) AS passed
FROM expected e LEFT JOIN policies p USING (policyname, cmd)
UNION ALL
SELECT 'no additional permissive storage rules', count(*) = 4 FROM policies
UNION ALL
SELECT 'unknown user cannot act as administrator',
  NOT public.has_role('00000000-0000-0000-0000-000000000000'::uuid, 'admin'::public.app_role)
UNION ALL
SELECT 'anonymous caller cannot act as administrator',
  NOT public.has_role(NULL::uuid, 'admin'::public.app_role)
UNION ALL
SELECT 'existing administrators retain access',
  EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin')
  AND NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin' AND NOT public.has_role(user_id, 'admin'::public.app_role));