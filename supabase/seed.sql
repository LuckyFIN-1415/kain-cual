-- Seed Data for Koperasi Tenun Cual Khas Bangka "Maslina"

-- 1. Insert Profile Data
INSERT INTO koperasi_profil (nama, sejarah, visi, misi, alamat, no_wa, instagram)
VALUES (
  'Koperasi Tenun Cual Khas Bangka "Maslina"',
  'Koperasi Tenun Cual Khas Bangka "Maslina" merupakan mitra binaan program CSR PT Timah (Persero) Tbk yang melestarikan kain Cual, tenun khas Bangka Belitung dengan motif dan warna yang mencerminkan akulturasi budaya Melayu dan Tionghoa di pulau ini.',
  'Menjadi pusat pelestarian dan pengembangan Kain Cual khas Bangka yang berkualitas dan berdaya saing global.',
  '1. Melestarikan motif dan teknik tenun tradisional Kain Cual.\n2. Memberdayakan perajin lokal untuk meningkatkan kesejahteraan ekonomi.\n3. Memperluas pasar Kain Cual melalui inovasi produk dan pemasaran digital.',
  'Jl. Sudirman No. 123, Pangkalpinang, Bangka Belitung',
  '6281234567890',
  '@tenuncualmaslina'
);

-- 2. Insert Categories Data
INSERT INTO kategori_produk (nama, slug) VALUES 
('Kain Cual', 'kain-cual'),
('Selendang / Syal', 'selendang-syal'),
('Aksesoris Tenun', 'aksesoris-tenun');

-- 3. Insert Dummy Products (Optional, you can add this if needed, using the category IDs generated above)
-- Since UUIDs are generated dynamically, we would normally use subqueries to get the category IDs.
DO $$
DECLARE
  kain_id uuid;
  selendang_id uuid;
  aksesoris_id uuid;
BEGIN
  SELECT id INTO kain_id FROM kategori_produk WHERE slug = 'kain-cual';
  SELECT id INTO selendang_id FROM kategori_produk WHERE slug = 'selendang-syal';
  SELECT id INTO aksesoris_id FROM kategori_produk WHERE slug = 'aksesoris-tenun';

  INSERT INTO produk (nama, slug, kategori_id, deskripsi, motif, harga, stok, aktif) VALUES
  ('Kain Cual Sutra Motif Kembang Setaman', 'kain-cual-sutra-motif-kembang-setaman', kain_id, 'Kain Cual berbahan sutra asli dengan motif Kembang Setaman yang melambangkan keindahan alam Bangka.', 'Kembang Setaman', 1500000, 10, true),
  ('Selendang Cual Benang Emas', 'selendang-cual-benang-emas', selendang_id, 'Selendang dengan sulaman benang emas, cocok untuk acara formal.', 'Pucuk Rebung', 750000, 15, true),
  ('Dompet Tenun Cual', 'dompet-tenun-cual', aksesoris_id, 'Dompet wanita berbahan tenun Cual dengan desain elegan.', 'Campuran', 250000, 20, true);
END $$;
