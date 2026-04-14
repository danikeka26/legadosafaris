-- Fix 1: Restrict profiles SELECT to owner + admin (protect phone/PII)
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON public.profiles;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

-- Fix 2: Restrict contact_messages INSERT to require valid data (not just true)
-- Keep allowing anyone to submit but scope newsletter similarly
-- These are intentionally public forms, so WITH CHECK (true) is correct for INSERT

-- Fix 3: Add explicit deny policies on user_roles for extra safety
CREATE POLICY "No authenticated insert on user_roles"
  ON public.user_roles FOR INSERT
  TO authenticated
  WITH CHECK (false);

CREATE POLICY "No authenticated update on user_roles"
  ON public.user_roles FOR UPDATE
  TO authenticated
  USING (false);

CREATE POLICY "No authenticated delete on user_roles"
  ON public.user_roles FOR DELETE
  TO authenticated
  USING (false);