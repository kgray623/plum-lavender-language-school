CREATE TABLE public.lesson_inquiries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL,
 email text NOT NULL,
 phone text NOT NULL DEFAULT '',
 lesson_type text NOT NULL,
 language text NOT NULL,
 message text NOT NULL,
 source text NOT NULL,
 trap text NOT NULL DEFAULT ''
);
GRANT ALL ON public.lesson_inquiries TO service_role;
REVOKE ALL ON public.lesson_inquiries FROM anon, authenticated;
ALTER TABLE public.lesson_inquiries ENABLE ROW LEVEL SECURITY;
CREATE INDEX lesson_inquiries_created_at_idx ON public.lesson_inquiries (created_at DESC);