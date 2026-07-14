import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, MessageCircle } from 'lucide-react'

export const revalidate = 60

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: product } = await supabase
    .from('produk')
    .select('*, kategori_produk(nama)')
    .eq('slug', slug)
    .single()

  if (!product) {
    notFound()
  }

  // Fetch admin profile for WhatsApp number
  const { data: profil } = await supabase
    .from('koperasi_profil')
    .select('no_wa, nama')
    .single()

  const phoneNumber = profil?.no_wa || '6281234567890'
  
  // Format message for WhatsApp
  const message = `Halo ${profil?.nama || 'Koperasi Maslina'}, saya tertarik dengan produk *${product.nama}*. Apakah stoknya masih tersedia?`
  const waLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <div className="bg-background min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <Link href="/produk" className="inline-flex items-center text-primary hover:text-secondary mb-8 transition-colors">
          <ArrowLeft size={20} className="mr-2" />
          Kembali ke Koleksi
        </Link>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-foreground/5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Gallery Section */}
            <div className="p-8 bg-foreground/5">
              {product.foto_urls && product.foto_urls.length > 0 ? (
                <div className="space-y-4">
                  {/* Main Image */}
                  <div className="relative aspect-square rounded-lg overflow-hidden border border-foreground/10 bg-white">
                    <Image
                      src={product.foto_urls[0]}
                      alt={product.nama}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  {/* Thumbnails (if multiple) */}
                  {product.foto_urls.length > 1 && (
                    <div className="grid grid-cols-4 gap-4">
                      {product.foto_urls.map((url: string, index: number) => (
                        <div key={index} className="relative aspect-square rounded-md overflow-hidden border border-foreground/10 bg-white">
                          <Image src={url} alt={`${product.nama} - ${index + 1}`} fill className="object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="aspect-square flex items-center justify-center bg-foreground/10 rounded-lg text-foreground/40">
                  Tidak ada foto
                </div>
              )}
            </div>

            {/* Details Section */}
            <div className="p-8 md:p-12 flex flex-col">
              <div className="mb-2">
                <span className="inline-block px-3 py-1 bg-secondary/20 text-secondary-foreground text-xs font-bold uppercase tracking-wider rounded-full">
                  {product.kategori_produk?.nama}
                </span>
              </div>
              
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                {product.nama}
              </h1>
              
              <div className="text-3xl font-bold text-primary mb-8 pb-8 border-b border-foreground/10">
                {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(product.harga || 0)}
              </div>

              <div className="space-y-6 flex-grow">
                <div>
                  <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Deskripsi
                  </h3>
                  <p className="text-foreground/80 leading-relaxed whitespace-pre-wrap">
                    {product.deskripsi || 'Belum ada deskripsi.'}
                  </p>
                </div>

                {product.motif && (
                  <div>
                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Motif
                    </h3>
                    <p className="text-foreground/80">
                      {product.motif}
                    </p>
                  </div>
                )}
                
                <div>
                  <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Stok
                  </h3>
                  <p className={`font-medium ${product.stok > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {product.stok > 0 ? `${product.stok} tersedia` : 'Habis'}
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-foreground/10">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg shadow-md transition-all transform hover:scale-[1.02]"
                >
                  <MessageCircle size={24} />
                  Pesan via WhatsApp
                </a>
                <p className="text-center text-sm text-foreground/50 mt-4">
                  Klik tombol di atas untuk menghubungi admin kami.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
