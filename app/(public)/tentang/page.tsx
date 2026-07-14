import { createClient } from '@/lib/supabase/server'

export const revalidate = 60 // Revalidate every 60 seconds

export default async function TentangPage() {
  const supabase = await createClient()
  
  const { data: profil } = await supabase
    .from('koperasi_profil')
    .select('*')
    .single()

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-secondary">Tentang Kami</h1>
          <p className="text-lg opacity-90">Mengenal lebih dekat Koperasi Tenun Cual Khas Bangka "Maslina" dan filosofi Kain Cual.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-20">
        
        {/* Sejarah Koperasi */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-3xl font-bold text-primary mb-6">Sejarah Koperasi</h2>
            <div className="w-16 h-1 bg-secondary mb-6" />
            <div className="prose prose-lg text-foreground/80">
              <p>
                {profil?.sejarah || 'Koperasi Tenun Cual Khas Bangka "Maslina" didirikan dengan tujuan mulia untuk melestarikan dan mengembangkan kerajinan tenun Cual yang merupakan warisan budaya Bangka Belitung.'}
              </p>
              <p>
                Sebagai mitra binaan program CSR PT Timah (Persero) Tbk, kami mendapatkan dukungan penuh dalam pengembangan kapasitas perajin, pemasaran, dan pelestarian motif-motif tradisional yang hampir punah.
              </p>
            </div>
          </div>
          <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
            {/* Placeholder image for cooperative profile */}
            <div className="absolute inset-0 bg-primary/10 flex items-center justify-center text-primary/50">
              <span className="font-serif text-xl">Foto Koperasi / Pengurus</span>
            </div>
          </div>
        </section>

        {/* Visi & Misi */}
        <section className="bg-foreground/5 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-primary mb-4">Visi & Misi</h2>
            <div className="w-16 h-1 bg-secondary mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="text-secondary text-2xl">✦</span> Visi
              </h3>
              <p className="text-foreground/80 leading-relaxed whitespace-pre-wrap">
                {profil?.visi || 'Menjadi pusat pelestarian dan pengembangan Kain Cual khas Bangka yang berkualitas dan berdaya saing global.'}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="text-secondary text-2xl">✦</span> Misi
              </h3>
              <div className="text-foreground/80 leading-relaxed whitespace-pre-wrap">
                {profil?.misi || '1. Melestarikan motif dan teknik tenun tradisional Kain Cual.\n2. Memberdayakan perajin lokal untuk meningkatkan kesejahteraan ekonomi.\n3. Memperluas pasar Kain Cual melalui inovasi produk dan pemasaran digital.'}
              </div>
            </div>
          </div>
        </section>

        {/* Filosofi Kain Cual */}
        <section className="text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-primary mb-6">Filosofi Kain Cual Bangka</h2>
          <div className="w-16 h-1 bg-secondary mx-auto mb-8" />
          <p className="text-lg text-foreground/80 leading-relaxed mb-6">
            Kain Cual adalah perpaduan keindahan yang lahir dari akulturasi budaya Melayu dan Tionghoa di Tanah Bangka. Istilah "Cual" awalnya merujuk pada celupan awal benang sebelum ditenun.
          </p>
          <p className="text-lg text-foreground/80 leading-relaxed">
            Motif-motif pada kain Cual tidak hanya sekadar hiasan, melainkan mengandung makna filosofis yang dalam. Motif Flora seperti Kembang Setaman melambangkan kesucian dan keanggunan, sementara motif Fauna melambangkan keperkasaan dan kelincahan. Warna-warna cerah dan emas melambangkan kejayaan dan kemakmuran masyarakat Bangka.
          </p>
        </section>
      </div>
    </div>
  )
}
