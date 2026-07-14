import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import Image from 'next/image'

export const revalidate = 60

export default async function ProdukPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const kategoriSlug = params.kategori as string | undefined

  const supabase = await createClient()

  // Fetch categories
  const { data: categories } = await supabase
    .from('kategori_produk')
    .select('*')
    .order('nama')

  // Build query for products
  let query = supabase
    .from('produk')
    .select('*, kategori_produk!inner(nama, slug)')
    .eq('aktif', true)
    .order('created_at', { ascending: false })

  if (kategoriSlug) {
    query = query.eq('kategori_produk.slug', kategoriSlug)
  }

  const { data: products } = await query

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-4xl font-bold mb-4 text-secondary">Koleksi Produk</h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Temukan keindahan dan keunikan Kain Cual asli dari perajin terbaik kami.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Filter */}
        <div className="flex flex-wrap gap-3 mb-10 justify-center">
          <Link
            href="/produk"
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              !kategoriSlug ? 'bg-secondary text-secondary-foreground' : 'bg-foreground/5 hover:bg-foreground/10 text-foreground/80'
            }`}
          >
            Semua
          </Link>
          {categories?.map((cat) => (
            <Link
              key={cat.id}
              href={`/produk?kategori=${cat.slug}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                kategoriSlug === cat.slug ? 'bg-secondary text-secondary-foreground' : 'bg-foreground/5 hover:bg-foreground/10 text-foreground/80'
              }`}
            >
              {cat.nama}
            </Link>
          ))}
        </div>

        {/* Product Grid */}
        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <Link key={product.id} href={`/produk/${product.slug}`} className="group block">
                <div className="bg-white rounded-lg shadow-sm border border-foreground/5 overflow-hidden transition-all hover:shadow-md h-full flex flex-col">
                  <div className="relative aspect-square bg-foreground/5">
                    {product.foto_urls && product.foto_urls.length > 0 ? (
                      <Image
                        src={product.foto_urls[0]}
                        alt={product.nama}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-foreground/40">
                        No Image
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex-grow flex flex-col">
                    <p className="text-xs text-primary/80 uppercase tracking-wider font-medium mb-1">
                      {product.kategori_produk?.nama}
                    </p>
                    <h3 className="font-serif font-bold text-lg mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {product.nama}
                    </h3>
                    <div className="mt-auto">
                      <p className="font-bold text-lg text-secondary-foreground">
                        {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(product.harga || 0)}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-2xl font-serif text-foreground/50 mb-2">Tidak ada produk</h3>
            <p className="text-foreground/60">Koleksi untuk kategori ini belum tersedia.</p>
          </div>
        )}
      </div>
    </div>
  )
}
