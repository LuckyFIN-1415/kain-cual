'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { useToast } from '@/components/Toast'

export default function AdminKategoriPage() {
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [currentId, setCurrentId] = useState<string | null>(null)
  
  const [nama, setNama] = useState('')

  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const supabase = createClient()
  const { toast } = useToast()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    const { data } = await supabase.from('kategori_produk').select('*').order('created_at', { ascending: false })
    if (data) setCategories(data)
    setLoading(false)
  }

  const handleOpenModal = (cat: any = null) => {
    if (cat) {
      setNama(cat.nama)
      setIsEditing(true)
      setCurrentId(cat.id)
    } else {
      setNama('')
      setIsEditing(false)
      setCurrentId(null)
    }
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const slug = nama.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    
    try {
      if (isEditing && currentId) {
        const { error } = await supabase.from('kategori_produk').update({ nama, slug }).eq('id', currentId)
        if (error) throw error
        toast('Kategori berhasil diperbarui', 'success')
      } else {
        const { error } = await supabase.from('kategori_produk').insert([{ nama, slug }])
        if (error) throw error
        toast('Kategori berhasil ditambahkan', 'success')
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
      const { error } = await supabase.from('kategori_produk').delete().eq('id', deleteId)
      if (error) throw error
      toast('Kategori berhasil dihapus', 'success')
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
        <h1 className="text-2xl font-bold text-gray-900">Kelola Kategori</h1>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center gap-2"
        >
          <Plus size={18} /> Tambah Kategori
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 font-semibold text-gray-600 text-sm w-1/2">Nama Kategori</th>
              <th className="p-4 font-semibold text-gray-600 text-sm">Slug</th>
              <th className="p-4 font-semibold text-gray-600 text-sm w-32">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={3} className="p-4 text-center text-gray-500">Memuat data...</td></tr>
            ) : categories.length === 0 ? (
              <tr><td colSpan={3} className="p-4 text-center text-gray-500">Belum ada kategori</td></tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-4">{cat.nama}</td>
                  <td className="p-4 text-gray-500">{cat.slug}</td>
                  <td className="p-4 flex gap-2">
                    <button onClick={() => handleOpenModal(cat)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded">
                      <Edit size={16} />
                    </button>
                    <button onClick={() => { setDeleteId(cat.id); setIsConfirmOpen(true) }} className="p-1.5 text-red-600 hover:bg-red-50 rounded">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 animate-in zoom-in-95">
            <h2 className="text-xl font-bold mb-6">{isEditing ? 'Edit Kategori' : 'Tambah Kategori'}</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Kategori</label>
                <input 
                  type="text" 
                  required 
                  value={nama} 
                  onChange={(e) => setNama(e.target.value)} 
                  className="w-full p-2 border rounded-md focus:ring-primary focus:border-primary" 
                />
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
        title="Hapus Kategori"
        message="Yakin ingin menghapus kategori ini? Pastikan tidak ada produk yang terhubung ke kategori ini."
        onConfirm={handleDelete}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </div>
  )
}
