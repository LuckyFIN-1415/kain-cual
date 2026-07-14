'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { useToast } from '@/components/Toast'
import { ImageUploadField } from '@/components/ImageUploadField'

export default function AdminProdukPage() {
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [currentId, setCurrentId] = useState<string | null>(null)
  
  // Form states
  const [nama, setNama] = useState('')
  const [kategoriId, setKategoriId] = useState('')
  const [deskripsi, setDeskripsi] = useState('')
  const [motif, setMotif] = useState('')
  const [harga, setHarga] = useState('')
  const [stok, setStok] = useState('0')
  const [fotoUrls, setFotoUrls] = useState<string[]>([])
  const [aktif, setAktif] = useState(true)

  // Delete states
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const supabase = createClient()
  const { toast } = useToast()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    const [prodRes, catRes] = await Promise.all([
      supabase.from('produk').select('*, kategori_produk(nama)').order('created_at', { ascending: false }),
      supabase.from('kategori_produk').select('*').order('nama')
    ])
    
    if (prodRes.data) setProducts(prodRes.data)
    if (catRes.data) setCategories(catRes.data)
    setLoading(false)
  }

  const resetForm = () => {
    setNama('')
    setKategoriId('')
    setDeskripsi('')
    setMotif('')
    setHarga('')
    setStok('0')
    setFotoUrls([])
    setAktif(true)
    setIsEditing(false)
    setCurrentId(null)
  }

  const handleOpenModal = (product: any = null) => {
    if (product) {
      setNama(product.nama)
      setKategoriId(product.kategori_id || '')
      setDeskripsi(product.deskripsi || '')
      setMotif(product.motif || '')
      setHarga(product.harga?.toString() || '')
      setStok(product.stok?.toString() || '0')
      setFotoUrls(product.foto_urls || [])
      setAktif(product.aktif)
      setIsEditing(true)
      setCurrentId(product.id)
    } else {
      resetForm()
    }
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const slug = nama.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    
    const payload = {
      nama,
      slug,
      kategori_id: kategoriId || null,
      deskripsi,
      motif,
      harga: harga ? parseFloat(harga) : 0,
      stok: parseInt(stok) || 0,
      foto_urls: fotoUrls,
      aktif
    }

    try {
      if (isEditing && currentId) {
        const { error } = await supabase.from('produk').update(payload).eq('id', currentId)
        if (error) throw error
        toast('Produk berhasil diperbarui', 'success')
      } else {
        const { error } = await supabase.from('produk').insert([payload])
        if (error) throw error
        toast('Produk berhasil ditambahkan', 'success')
      }
      setIsModalOpen(false)
      fetchData()
    } catch (error: any) {
      toast(error.message, 'error')
    }
  }

  const handleDelete = async () => {
    if (!deleteId) return
    try {
      const { error } = await supabase.from('produk').delete().eq('id', deleteId)
      if (error) throw error
      toast('Produk berhasil dihapus', 'success')
      fetchData()
    } catch (error: any) {
      toast(error.message, 'error')
    } finally {
      setIsConfirmOpen(false)
      setDeleteId(null)
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Kelola Produk</h1>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center gap-2"
        >
          <Plus size={18} /> Tambah Produk
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 font-semibold text-gray-600 text-sm">Nama</th>
              <th className="p-4 font-semibold text-gray-600 text-sm">Kategori</th>
              <th className="p-4 font-semibold text-gray-600 text-sm">Harga</th>
              <th className="p-4 font-semibold text-gray-600 text-sm">Stok</th>
              <th className="p-4 font-semibold text-gray-600 text-sm">Status</th>
              <th className="p-4 font-semibold text-gray-600 text-sm">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="p-4 text-center text-gray-500">Memuat data...</td></tr>
            ) : products.length === 0 ? (
              <tr><td colSpan={6} className="p-4 text-center text-gray-500">Belum ada produk</td></tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-4">{product.nama}</td>
                  <td className="p-4 text-gray-600">{product.kategori_produk?.nama || '-'}</td>
                  <td className="p-4">Rp {product.harga?.toLocaleString('id-ID')}</td>
                  <td className="p-4">{product.stok}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${product.aktif ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {product.aktif ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    <button onClick={() => handleOpenModal(product)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded">
                      <Edit size={16} />
                    </button>
                    <button onClick={() => { setDeleteId(product.id); setIsConfirmOpen(true) }} className="p-1.5 text-red-600 hover:bg-red-50 rounded">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-start overflow-y-auto pt-10 pb-20">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl p-6 relative animate-in slide-in-from-top-10">
            <h2 className="text-xl font-bold mb-6">{isEditing ? 'Edit Produk' : 'Tambah Produk'}</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Produk *</label>
                  <input type="text" required value={nama} onChange={(e) => setNama(e.target.value)} className="w-full p-2 border rounded-md" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                  <select value={kategoriId} onChange={(e) => setKategoriId(e.target.value)} className="w-full p-2 border rounded-md">
                    <option value="">-- Pilih Kategori --</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.nama}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Harga (Rp)</label>
                  <input type="number" value={harga} onChange={(e) => setHarga(e.target.value)} className="w-full p-2 border rounded-md" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Stok</label>
                  <input type="number" value={stok} onChange={(e) => setStok(e.target.value)} className="w-full p-2 border rounded-md" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Motif</label>
                  <input type="text" value={motif} onChange={(e) => setMotif(e.target.value)} className="w-full p-2 border rounded-md" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <div className="flex items-center gap-2 mt-2">
                    <input type="checkbox" id="aktif" checked={aktif} onChange={(e) => setAktif(e.target.checked)} className="w-4 h-4" />
                    <label htmlFor="aktif">Tampilkan di Publik</label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
                <textarea value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} rows={4} className="w-full p-2 border rounded-md"></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Foto Produk</label>
                <ImageUploadField 
                  value={fotoUrls} 
                  onChange={(urls) => setFotoUrls(urls as string[])} 
                  multiple={true} 
                  bucket="uploads"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded-md hover:bg-gray-50">Batal</button>
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Hapus Produk"
        message="Apakah Anda yakin ingin menghapus produk ini? Tindakan ini tidak dapat dibatalkan."
        onConfirm={handleDelete}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </div>
  )
}
