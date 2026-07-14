-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: koperasi_profil
CREATE TABLE koperasi_profil (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nama text NOT NULL DEFAULT 'Koperasi Tenun Cual Khas Bangka "Maslina"',
  sejarah text,
  visi text,
  misi text,
  alamat text,
  no_wa text,
  instagram text,
  foto_pengurus text,
  updated_at timestamptz DEFAULT now()
);

-- Table: kategori_produk
CREATE TABLE kategori_produk (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nama text NOT NULL,
  slug text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Table: produk
CREATE TABLE produk (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nama text NOT NULL,
  slug text UNIQUE NOT NULL,
  kategori_id uuid REFERENCES kategori_produk(id) ON DELETE SET NULL,
  deskripsi text,
  motif text,
  harga numeric,
  stok integer DEFAULT 0,
  foto_urls text[],
  aktif boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Table: galeri
CREATE TABLE galeri (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  judul text,
  foto_url text NOT NULL,
  kategori text,
  created_at timestamptz DEFAULT now()
);

-- Table: pesan_masuk
CREATE TABLE pesan_masuk (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nama text NOT NULL,
  no_wa text,
  pesan text NOT NULL,
  status text DEFAULT 'baru',
  created_at timestamptz DEFAULT now()
);

-- Table: admin_users
CREATE TABLE admin_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nama text,
  role text DEFAULT 'admin'
);

-- Enable Row Level Security (RLS)
ALTER TABLE koperasi_profil ENABLE ROW LEVEL SECURITY;
ALTER TABLE kategori_produk ENABLE ROW LEVEL SECURITY;
ALTER TABLE produk ENABLE ROW LEVEL SECURITY;
ALTER TABLE galeri ENABLE ROW LEVEL SECURITY;
ALTER TABLE pesan_masuk ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Setup Storage for uploads (Assuming you create a bucket named 'uploads')
-- You will need to create the bucket in the Supabase Dashboard.
-- insert into storage.buckets (id, name, public) values ('uploads', 'uploads', true);

-- Policies

-- Public SELECT policies
CREATE POLICY "Public profiles are viewable by everyone." ON koperasi_profil FOR SELECT USING (true);
CREATE POLICY "Public categories are viewable by everyone." ON kategori_produk FOR SELECT USING (true);
CREATE POLICY "Active products are viewable by everyone." ON produk FOR SELECT USING (aktif = true);
CREATE POLICY "Public galleries are viewable by everyone." ON galeri FOR SELECT USING (true);

-- Admin SELECT policy for all products (even inactive)
CREATE POLICY "Admins can view all products" ON produk FOR SELECT USING (auth.uid() IN (SELECT id FROM admin_users));

-- Public INSERT policy for pesan_masuk
CREATE POLICY "Public can insert messages" ON pesan_masuk FOR INSERT WITH CHECK (true);

-- Admin ALL operations policies
CREATE POLICY "Admins have full access to profiles" ON koperasi_profil FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));
CREATE POLICY "Admins have full access to categories" ON kategori_produk FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));
CREATE POLICY "Admins have full access to products" ON produk FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));
CREATE POLICY "Admins have full access to galleries" ON galeri FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));
CREATE POLICY "Admins have full access to messages" ON pesan_masuk FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));
CREATE POLICY "Admins have full access to admin_users" ON admin_users FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));

-- Create function to handle updated_at trigger
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to relevant tables
CREATE TRIGGER set_timestamp_koperasi_profil
BEFORE UPDATE ON koperasi_profil
FOR EACH ROW EXECUTE PROCEDURE handle_updated_at();

CREATE TRIGGER set_timestamp_produk
BEFORE UPDATE ON produk
FOR EACH ROW EXECUTE PROCEDURE handle_updated_at();
