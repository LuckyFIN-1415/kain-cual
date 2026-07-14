'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, Trash2 } from 'lucide-react'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { useToast } from '@/components/Toast'
import { ImageUploadField } from '@/components/ImageUploadField'
import Image from 'next/image'

export default function AdminGaleriPage() {
  const [galleries, setGalleries] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [judul, setJudul] = useState('')
  const [fotoUrl, setFotoUrl] = useState('')
  const [kategori, setKategori] = useState('Proses')

  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const supabase = createClient()
  const { toast } = useToast()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    const { data } = await supabase.from('galeri').select('*').order('created_at', { ascending: false })
    if (data) setGalleries(data)
    setLoading(false)
  }

  const handleOpenModal = () => {
    setJudul('')
    setFotoUrl('')
    setKategori('Proses')
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!fotoUrl) {
      toast('Silakan unggah foto terlebih dahulu', 'error')
      return
    }
    
    try {
      const { error } = await supabase.from('galeri').insert([{ judul, foto_url: fotoUrl, kategori }])
      if (error) throw error
      toast('Foto berhasil ditambahkan ke galeri', 'success')
      setIsModalOpen(false)
      fetchData()
    } catch (error: any) {
      toast(error.message, 'error')
    }
  }

  const handleDelete = async () => {
    if (!deleteId) return
    try {
      const { error } = await supabase.from('galeri').delete().eq('id', deleteId)
      if (error) throw error
      toast('Foto berhasil dihapus', 'success')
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
        <h1 className="text-2xl font-bold text-gray-900">Kelola Galeri</h1>
        <button 
          onClick={handleOpenModal}
          className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center gap-2"
        >
          <Plus size={18} /> Tambah Foto
        </button>
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-500">Memuat data...</div>
      ) : galleries.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500">Belum ada foto di galeri</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleries.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden group">
              <div className="relative aspect-square">
                <Image src={item.foto_url} alt={item.judul || 'Galeri'} fill className="object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => { setDeleteId(item.id); setIsConfirmOpen(true) }}
                    className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <span className="text-xs font-bold text-secondary uppercase tracking-wider">{item.kategori}</span>
                <p className="font-medium text-gray-900 mt-1 truncate">{item.judul || 'Tanpa Judul'}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 animate-in zoom-in-95">
            <h2 className="text-xl font-bold mb-6">Tambah Foto Galeri</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Unggah Foto *</label>
                <ImageUploadField 
                  value={fotoUrl} 
                  onChange={(url) => setFotoUrl(url as string)} 
                  multiple={false}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Judul (Opsional)</label>
                <input 
                  type="text" 
                  value={judul} 
                  onChange={(e) => setJudul(e.target.value)} 
                  className="w-full p-2 border rounded-md" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                <select 
                  value={kategori} 
                  onChange={(e) => setKategori(e.target.value)} 
                  className="w-full p-2 border rounded-md"
                >
                  <option value="Proses">Proses Tenun</option>
                  <option value="Kegiatan">Kegiatan / Pameran</option>
                  <option value="Produk">Produk</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded-md hover:bg-gray-50">Batal</button>
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Hapus Foto"
        message="Apakah Anda yakin ingin menghapus foto ini dari galeri?"
        onConfirm={handleDelete}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </div>
  )
}
