-- =====================================================
-- MABELESHOP - SCHÉMA SUPABASE COMPLET
-- Tables + Row Level Security (RLS)
-- =====================================================

-- 1) Table des profils utilisateurs (extension de auth.users)
-- =====================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  avatar_url text,
  country_code text default 'CD',
  city text,
  district text,
  is_agent boolean default false,
  trust_score integer default 50 check (trust_score >= 0 and trust_score <= 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index pour les profils
create index if not exists idx_profiles_location on public.profiles(country_code, city, district);
create index if not exists idx_profiles_is_agent on public.profiles(is_agent);

-- RLS pour profiles
alter table public.profiles enable row level security;

-- Chaque utilisateur peut voir son propre profil
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);

-- Chaque utilisateur peut mettre à jour son propre profil
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

-- Les profils publics sont visibles par tous (pour afficher vendeur)
create policy "Public profiles are viewable by everyone" on public.profiles
  for select using (true);

-- Insertion automatique lors de l'inscription
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- =====================================================
-- 2) Table des annonces (listings)
-- =====================================================
create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  price numeric not null,
  currency text default 'FC' check (currency in ('FC', 'USD', 'EUR')),
  category text not null check (category in ('vehicles', 'realestate', 'phones', 'electronics', 'fashion', 'services', 'other')),
  country_code text not null default 'CD',
  city text not null,
  district text,
  images text[] default '{}',
  condition text default 'used' check (condition in ('new', 'like_new', 'used', 'for_parts')),
  is_negotiable boolean default true,
  accepts_mobile_money boolean default true,
  accepts_secure_payment boolean default false,
  verification_code text,
  is_verified boolean default false,
  has_agent boolean default false,
  status text default 'active' check (status in ('draft', 'active', 'sold', 'expired', 'hidden')),
  views_count integer default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index pour les annonces
create index if not exists idx_listings_user on public.listings(user_id);
create index if not exists idx_listings_category on public.listings(category);
create index if not exists idx_listings_location on public.listings(country_code, city, district);
create index if not exists idx_listings_status on public.listings(status);
create index if not exists idx_listings_created on public.listings(created_at desc);

-- RLS pour listings
alter table public.listings enable row level security;

-- Tout le monde peut voir les annonces actives
create policy "Active listings are viewable by everyone" on public.listings
  for select using (status = 'active');

-- Les propriétaires peuvent voir toutes leurs annonces
create policy "Users can view own listings" on public.listings
  for select using (auth.uid() = user_id);

-- Les propriétaires peuvent créer des annonces
create policy "Users can create listings" on public.listings
  for insert with check (auth.uid() = user_id);

-- Les propriétaires peuvent mettre à jour leurs annonces
create policy "Users can update own listings" on public.listings
  for update using (auth.uid() = user_id);

-- Les propriétaires peuvent supprimer leurs annonces
create policy "Users can delete own listings" on public.listings
  for delete using (auth.uid() = user_id);

-- =====================================================
-- 3) Table des demandes publiques (public_requests)
-- =====================================================
create table if not exists public.public_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  max_price numeric,
  currency text default 'FC' check (currency in ('FC', 'USD', 'EUR')),
  category text,
  country_code text not null default 'CD',
  city text not null,
  district text,
  responses_count integer default 0,
  status text default 'open' check (status in ('open', 'closed', 'fulfilled')),
  created_at timestamptz not null default now(),
  expires_at timestamptz default (now() + interval '7 days')
);

-- Index pour les demandes publiques
create index if not exists idx_public_requests_user on public.public_requests(user_id);
create index if not exists idx_public_requests_location on public.public_requests(country_code, city, district);
create index if not exists idx_public_requests_status on public.public_requests(status);

-- RLS pour public_requests
alter table public.public_requests enable row level security;

-- Tout le monde peut voir les demandes ouvertes
create policy "Open requests are viewable by everyone" on public.public_requests
  for select using (status = 'open');

-- Les propriétaires peuvent voir toutes leurs demandes
create policy "Users can view own requests" on public.public_requests
  for select using (auth.uid() = user_id);

-- Les utilisateurs connectés peuvent créer des demandes
create policy "Users can create requests" on public.public_requests
  for insert with check (auth.uid() = user_id);

-- Les propriétaires peuvent mettre à jour leurs demandes
create policy "Users can update own requests" on public.public_requests
  for update using (auth.uid() = user_id);

-- =====================================================
-- 4) Table des candidatures agents (agent_applications)
-- =====================================================
create table if not exists public.agent_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  full_name text not null,
  phone text not null,
  country_code text not null default 'CD',
  city text not null,
  district text,
  id_type text default 'none' check (id_type in ('none', 'cni', 'passport', 'permit', 'other')),
  motivation text,
  availability text default 'flex' check (availability in ('flex', 'day', 'evening', 'weekend')),
  has_whatsapp boolean not null default true,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_notes text,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

-- Index pour les candidatures agents
create index if not exists idx_agent_applications_status on public.agent_applications(status);
create index if not exists idx_agent_applications_location on public.agent_applications(country_code, city, district);
create index if not exists idx_agent_applications_user on public.agent_applications(user_id);

-- RLS pour agent_applications
alter table public.agent_applications enable row level security;

-- PERSONNE ne peut voir les candidatures des autres (sécurité)
-- Seul le propriétaire peut voir sa propre candidature
create policy "Users can view own application" on public.agent_applications
  for select using (auth.uid() = user_id);

-- Les utilisateurs peuvent créer une candidature
create policy "Users can create application" on public.agent_applications
  for insert with check (auth.uid() = user_id OR user_id IS NULL);

-- Les utilisateurs peuvent mettre à jour leur candidature (avant approbation)
create policy "Users can update own pending application" on public.agent_applications
  for update using (auth.uid() = user_id AND status = 'pending');

-- =====================================================
-- 5) Table des demandes d'agents (agent_requests)
-- =====================================================
create table if not exists public.agent_requests (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid references public.listings(id) on delete set null,
  request_type text not null check (request_type in ('verify_listing', 'handover_help', 'delivery', 'assist_posting')),
  country_code text not null default 'CD',
  city text not null,
  district text,
  details text,
  preferred_time text default 'any' check (preferred_time in ('any', 'today', 'tomorrow', 'this_week')),
  status text not null default 'open' check (status in ('open', 'assigned', 'in_progress', 'done', 'cancelled')),
  assigned_agent_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index pour les demandes d'agents
create index if not exists idx_agent_requests_status on public.agent_requests(status);
create index if not exists idx_agent_requests_location on public.agent_requests(country_code, city, district);
create index if not exists idx_agent_requests_requester on public.agent_requests(requester_id);
create index if not exists idx_agent_requests_agent on public.agent_requests(assigned_agent_id);

-- RLS pour agent_requests
alter table public.agent_requests enable row level security;

-- PERSONNE ne peut voir les demandes des autres (sécurité)
-- Seul le demandeur peut voir sa propre demande
create policy "Users can view own agent requests" on public.agent_requests
  for select using (auth.uid() = requester_id);

-- Les agents assignés peuvent voir les demandes qui leur sont assignées
create policy "Agents can view assigned requests" on public.agent_requests
  for select using (auth.uid() = assigned_agent_id);

-- Les utilisateurs peuvent créer une demande
create policy "Users can create agent request" on public.agent_requests
  for insert with check (auth.uid() = requester_id);

-- Les demandeurs peuvent annuler leur demande
create policy "Users can cancel own request" on public.agent_requests
  for update using (auth.uid() = requester_id);

-- =====================================================
-- 6) Table des conversations (conversations)
-- =====================================================
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid references public.listings(id) on delete set null,
  buyer_id uuid not null references public.profiles(id) on delete cascade,
  seller_id uuid not null references public.profiles(id) on delete cascade,
  last_message_at timestamptz default now(),
  status text default 'active' check (status in ('active', 'archived', 'blocked')),
  created_at timestamptz not null default now()
);

-- Index pour les conversations
create index if not exists idx_conversations_buyer on public.conversations(buyer_id);
create index if not exists idx_conversations_seller on public.conversations(seller_id);
create index if not exists idx_conversations_listing on public.conversations(listing_id);

-- RLS pour conversations
alter table public.conversations enable row level security;

-- Seuls les participants peuvent voir leurs conversations
create policy "Participants can view conversations" on public.conversations
  for select using (auth.uid() = buyer_id OR auth.uid() = seller_id);

-- Les utilisateurs peuvent créer des conversations
create policy "Users can create conversations" on public.conversations
  for insert with check (auth.uid() = buyer_id);

-- =====================================================
-- 7) Table des messages (messages)
-- =====================================================
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  message_type text default 'text' check (message_type in ('text', 'image', 'audio', 'system')),
  is_read boolean default false,
  created_at timestamptz not null default now()
);

-- Index pour les messages
create index if not exists idx_messages_conversation on public.messages(conversation_id);
create index if not exists idx_messages_sender on public.messages(sender_id);
create index if not exists idx_messages_created on public.messages(created_at desc);

-- RLS pour messages
alter table public.messages enable row level security;

-- Seuls les participants de la conversation peuvent voir les messages
create policy "Conversation participants can view messages" on public.messages
  for select using (
    exists (
      select 1 from public.conversations c
      where c.id = conversation_id
      and (c.buyer_id = auth.uid() or c.seller_id = auth.uid())
    )
  );

-- Les participants peuvent envoyer des messages
create policy "Participants can send messages" on public.messages
  for insert with check (
    auth.uid() = sender_id
    and exists (
      select 1 from public.conversations c
      where c.id = conversation_id
      and (c.buyer_id = auth.uid() or c.seller_id = auth.uid())
    )
  );

-- =====================================================
-- 8) Table des favoris (favorites)
-- =====================================================
create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid not null references public.listings(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, listing_id)
);

-- Index pour les favoris
create index if not exists idx_favorites_user on public.favorites(user_id);
create index if not exists idx_favorites_listing on public.favorites(listing_id);

-- RLS pour favorites
alter table public.favorites enable row level security;

-- Chaque utilisateur ne peut voir que ses propres favoris
create policy "Users can view own favorites" on public.favorites
  for select using (auth.uid() = user_id);

-- Les utilisateurs peuvent ajouter des favoris
create policy "Users can add favorites" on public.favorites
  for insert with check (auth.uid() = user_id);

-- Les utilisateurs peuvent supprimer leurs favoris
create policy "Users can remove favorites" on public.favorites
  for delete using (auth.uid() = user_id);

-- =====================================================
-- 9) Table des signalements (reports)
-- =====================================================
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid references public.listings(id) on delete set null,
  user_id uuid references public.profiles(id) on delete set null,
  reason text not null check (reason in ('fraud', 'inappropriate', 'spam', 'wrong_category', 'other')),
  details text,
  status text default 'pending' check (status in ('pending', 'reviewed', 'action_taken', 'dismissed')),
  created_at timestamptz not null default now()
);

-- Index pour les signalements
create index if not exists idx_reports_listing on public.reports(listing_id);
create index if not exists idx_reports_status on public.reports(status);

-- RLS pour reports
alter table public.reports enable row level security;

-- Seul le reporter peut voir son signalement
create policy "Users can view own reports" on public.reports
  for select using (auth.uid() = reporter_id);

-- Les utilisateurs peuvent créer des signalements
create policy "Users can create reports" on public.reports
  for insert with check (auth.uid() = reporter_id);

-- =====================================================
-- FIN DU SCHÉMA
-- =====================================================

-- INSTRUCTIONS :
-- 1. Copiez ce fichier SQL
-- 2. Allez dans votre dashboard Supabase
-- 3. Cliquez sur "SQL Editor"
-- 4. Collez le code et cliquez sur "Run"
-- 5. Les tables seront créées avec la sécurité RLS activée

