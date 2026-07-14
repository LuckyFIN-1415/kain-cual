import { createClient } from '@/lib/supabase/server'
import { Package, MessageSquare, Tags, Image as ImageIcon } from 'lucide-react'

export const revalidate = 0

export default async function DashboardPage() {
  const supabase = await createClient()

  // Fetch counts
  const [{ count: produkCount }, { count: pesanCount }, { count: kategoriCount }, { count: galeriCount }] = await Promise.all([
    supabase.from('produk').select('*', { count: 'exact', head: true }),
    supabase.from('pesan_masuk').select('*', { count: 'exact', head: true }).eq('status', 'baru'),
    supabase.from('kategori_produk').select('*', { count: 'exact', head: true }),
    supabase.from('galeri').select('*', { count: 'exact', head: true }),
  ])

  const stats = [
    { title: 'Total Produk', value: produkCount || 0, icon: Package, color: 'bg-blue-500' },
    { title: 'Pesan Baru', value: pesanCount || 0, icon: MessageSquare, color: 'bg-red-500' },
    { title: 'Kategori', value: kategoriCount || 0, icon: Tags, color: 'bg-green-500' },
    { title: 'Foto Galeri', value: galeriCount || 0, icon: ImageIcon, color: 'bg-purple-500' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.title} className="bg-white rounded-lg shadow-sm p-6 border border-gray-100 flex items-center">
              <div className={`${stat.color} text-white p-4 rounded-lg mr-4`}>
                <Icon size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Selamat Datang di Panel Admin</h2>
        <p className="text-gray-600">
          Gunakan menu di sebelah kiri untuk mengelola produk, galeri, pesan, dan informasi koperasi.
        </p>
      </div>
    </div>
  )
}
