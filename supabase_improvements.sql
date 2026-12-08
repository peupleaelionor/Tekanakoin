-- =====================================================
-- TEKANAKOIN - AMÉLIORATIONS SUPABASE (A + B)
-- Exécutez ce fichier dans le SQL Editor de Supabase
-- =====================================================

-- =====================================================
-- AMÉLIORATION B : Extension pgcrypto
-- =====================================================
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =====================================================
-- AMÉLIORATION B : Fonction trigger améliorée avec vérifications défensives
-- =====================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  -- Vérification défensive pour NULL
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    new.id, 
    COALESCE(new.raw_user_meta_data->>'full_name', '')
  );
  RETURN new;
EXCEPTION WHEN OTHERS THEN
  -- Log l'erreur mais ne bloque pas l'inscription
  RAISE WARNING 'handle_new_user error: %', SQLERRM;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Révoquer l'exécution publique de la fonction trigger
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC;

-- =====================================================
-- AMÉLIORATION A : Convertir auth.uid() -> (SELECT auth.uid())
-- Pour toutes les policies existantes
-- =====================================================

-- 1) PROFILES POLICIES
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING ((SELECT auth.uid()) = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING ((SELECT auth.uid()) = id);

-- 2) LISTINGS POLICIES
DROP POLICY IF EXISTS "Users can view own listings" ON public.listings;
CREATE POLICY "Users can view own listings" ON public.listings
  FOR SELECT USING ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can insert own listings" ON public.listings;
CREATE POLICY "Users can insert own listings" ON public.listings
  FOR INSERT WITH CHECK ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can update own listings" ON public.listings;
CREATE POLICY "Users can update own listings" ON public.listings
  FOR UPDATE USING ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can delete own listings" ON public.listings;
CREATE POLICY "Users can delete own listings" ON public.listings
  FOR DELETE USING ((SELECT auth.uid()) = user_id);

-- 3) AGENT_APPLICATIONS POLICIES
DROP POLICY IF EXISTS "Users can view own applications" ON public.agent_applications;
CREATE POLICY "Users can view own applications" ON public.agent_applications
  FOR SELECT USING ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can insert own applications" ON public.agent_applications;
CREATE POLICY "Users can insert own applications" ON public.agent_applications
  FOR INSERT WITH CHECK ((SELECT auth.uid()) = user_id);

-- 4) AGENT_REQUESTS POLICIES
DROP POLICY IF EXISTS "Users can view own requests" ON public.agent_requests;
CREATE POLICY "Users can view own requests" ON public.agent_requests
  FOR SELECT USING ((SELECT auth.uid()) = requester_id);

DROP POLICY IF EXISTS "Users can insert own requests" ON public.agent_requests;
CREATE POLICY "Users can insert own requests" ON public.agent_requests
  FOR INSERT WITH CHECK ((SELECT auth.uid()) = requester_id);

DROP POLICY IF EXISTS "Agents can view assigned requests" ON public.agent_requests;
CREATE POLICY "Agents can view assigned requests" ON public.agent_requests
  FOR SELECT USING ((SELECT auth.uid()) = agent_id);

-- 5) MESSAGES POLICIES
DROP POLICY IF EXISTS "Users can view own messages" ON public.messages;
CREATE POLICY "Users can view own messages" ON public.messages
  FOR SELECT USING ((SELECT auth.uid()) = sender_id OR (SELECT auth.uid()) = receiver_id);

DROP POLICY IF EXISTS "Users can insert own messages" ON public.messages;
CREATE POLICY "Users can insert own messages" ON public.messages
  FOR INSERT WITH CHECK ((SELECT auth.uid()) = sender_id);

-- 6) FAVORITES POLICIES
DROP POLICY IF EXISTS "Users can view own favorites" ON public.favorites;
CREATE POLICY "Users can view own favorites" ON public.favorites
  FOR SELECT USING ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can insert own favorites" ON public.favorites;
CREATE POLICY "Users can insert own favorites" ON public.favorites
  FOR INSERT WITH CHECK ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can delete own favorites" ON public.favorites;
CREATE POLICY "Users can delete own favorites" ON public.favorites
  FOR DELETE USING ((SELECT auth.uid()) = user_id);

-- 7) REPORTS POLICIES
DROP POLICY IF EXISTS "Users can view own reports" ON public.reports;
CREATE POLICY "Users can view own reports" ON public.reports
  FOR SELECT USING ((SELECT auth.uid()) = reporter_id);

DROP POLICY IF EXISTS "Users can insert reports" ON public.reports;
CREATE POLICY "Users can insert reports" ON public.reports
  FOR INSERT WITH CHECK ((SELECT auth.uid()) = reporter_id);

-- =====================================================
-- VÉRIFICATION FINALE
-- =====================================================
DO $$
BEGIN
  RAISE NOTICE 'Améliorations A et B appliquées avec succès !';
  RAISE NOTICE '- Extension pgcrypto installée';
  RAISE NOTICE '- Fonction trigger améliorée avec vérifications défensives';
  RAISE NOTICE '- Toutes les policies converties avec (SELECT auth.uid())';
END $$;
