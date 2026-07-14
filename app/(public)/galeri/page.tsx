import { createClient } from '@/lib/supabase/server'
import Image from 'next/image'

export const revalidate = 60

export default async function GaleriPage() {
  const supabase = await createClient()

  const { data: galleries } = await supabase
    .from('galeri')
    .select('*')
    .order('created_at', { ascending: false })

  // Group by category
  const groupedGalleries = galleries?.reduce((acc: any, item) => {
    const cat = item.kategori || 'Lainnya'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(item)
    return acc
  }, {}) || {}

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-secondary">Galeri Kami</h1>
          <p className="text-lg opacity-90">Dokumentasi proses penenunan, kegiatan koperasi, dan pameran.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 space-y-20">
        {Object.keys(groupedGalleries).length > 0 ? (
          Object.keys(groupedGalleries).map((category) => (
            <section key={category}>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="font-serif text-3xl font-bold text-primary capitalize">{category}</h2>
                <div className="h-px bg-foreground/10 flex-grow" />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {groupedGalleries[category].map((item: any) => (
                  <div key={item.id} className="group relative aspect-video rounded-lg overflow-hidden bg-foreground/5 shadow-sm hover:shadow-lg transition-all">
                    <Image
                      src={item.foto_url}
                      alt={item.judul || 'Galeri'}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {item.judul && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <p className="text-white font-medium">{item.judul}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))
        ) : (
          <div className="text-center py-20">
            <h3 className="text-2xl font-serif text-foreground/50 mb-2">Belum ada foto</h3>
            <p className="text-foreground/60">Galeri foto akan segera ditambahkan.</p>
          </div>
        )}
      </div>
    </div>
  )
}
