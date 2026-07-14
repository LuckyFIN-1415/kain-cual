Buatkan website profil UMKM untuk "Koperasi Tenun Cual Khas Bangka - Maslina", mitra binaan CSR PT Timah (Persero) Tbk.

STACK:
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- Supabase (Postgres + Storage + Auth)
- Deploy target: Vercel

HALAMAN PUBLIC:
- / (Home): hero kain cual, ringkasan singkat koperasi, CTA ke /produk dan /kontak
- /tentang: sejarah koperasi, sejarah & filosofi kain Cual Bangka
- /produk: katalog produk grid, filter by kategori
- /produk/[slug]: detail produk (galeri foto, deskripsi, motif, harga, tombol pesan via WhatsApp)
- /galeri: galeri foto proses tenun & kegiatan
- /kontak: info kontak, alamat, WA CTA, form pesan sederhana (nama, no WA, pesan) yang insert ke Supabase

ADMIN DASHBOARD (/admin), protected via Supabase Auth + middleware:
- /admin/login
- /admin/dashboard: ringkasan jumlah produk & pesan masuk
- /admin/produk: CRUD produk (nama, kategori, harga, deskripsi, motif, stok, upload multi-foto)
- /admin/kategori: CRUD kategori produk
- /admin/galeri: CRUD foto galeri (upload, kategori: proses/kegiatan/produk)
- /admin/profil-koperasi: edit sejarah, visi, misi, alamat, no WA, instagram, foto pengurus
- /admin/pesan: lihat & update status pesan masuk (baru/dibaca/ditindaklanjuti)

KOMPONEN YANG DIBUTUHKAN:
- ConfirmDialog (konfirmasi delete)
- Toast notification system
- ImageUploadField (upload ke Supabase Storage, preview, multi-image untuk produk)
- Next.js middleware untuk proteksi route /admin/*

SKEMA SUPABASE (buat migration SQL):

```sql
create table koperasi_profil (
  id uuid primary key default gen_random_uuid(),
  nama text not null default 'Koperasi Tenun Cual Khas Bangka "Maslina"',
  sejarah text,
  visi text,
  misi text,
  alamat text,
  no_wa text,
  instagram text,
  foto_pengurus text,
  updated_at timestamptz default now()
);

create table kategori_produk (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  slug text unique not null,
  created_at timestamptz default now()
);

create table produk (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  slug text unique not null,
  kategori_id uuid references kategori_produk(id),
  deskripsi text,
  motif text,
  harga numeric,
  stok integer default 0,
  foto_urls text[],
  aktif boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table galeri (
  id uuid primary key default gen_random_uuid(),
  judul text,
  foto_url text not null,
  kategori text,
  created_at timestamptz default now()
);

create table pesan_masuk (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  no_wa text,
  pesan text not null,
  status text default 'baru',
  created_at timestamptz default now()
);

create table admin_users (
  id uuid primary key references auth.users(id),
  nama text,
  role text default 'admin'
);
```

RLS POLICY:
- Public SELECT: koperasi_profil, kategori_produk, produk (where aktif = true), galeri
- Public INSERT: pesan_masuk saja
- Semua write lainnya (INSERT/UPDATE/DELETE): hanya authenticated user yang ada di admin_users

SEO:
- Metadata per-route (title, description, OG image)
- Favicon custom bertema tenun/kain

KONTEN AWAL (placeholder, tandai jelas di komentar/CMS sebagai "perlu divalidasi pemilik"):
Koperasi Tenun Cual Khas Bangka "Maslina" merupakan mitra binaan program CSR PT Timah (Persero) Tbk yang melestarikan kain Cual, tenun khas Bangka Belitung dengan motif dan warna yang mencerminkan akulturasi budaya Melayu dan Tionghoa di pulau ini.

Kategori produk awal (placeholder, seed data): Kain Cual, Selendang/Syal, Aksesoris Tenun.

Desain: gunakan palet warna yang terinspirasi kain cual (merah marun, emas/kuning, hitam) dengan tone elegan-tradisional, bukan warna cerah generik. Tipografi serif untuk judul (kesan heritage), sans-serif untuk body text.

Ikuti pola arsitektur & komponen yang sama dengan proyek sebelumnya (Mirrando, Desa Mapur): konsisten dalam struktur folder, admin auth flow, dan penggunaan ImageUploadField.
