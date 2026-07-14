'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useToast } from '@/components/Toast'

export default function AdminProfilPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [id, setId] = useState<string | null>(null)
  
  const [formData, setFormData] = useState({
    nama: '',
    sejarah: '',
    visi: '',
    misi: '',
    alamat: '',
    no_wa: '',
    instagram: '',
  })

  const supabase = createClient()
  const { toast } = useToast()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    const { data } = await supabase.from('koperasi_profil').select('*').single()
    if (data) {
      setId(data.id)
      setFormData({
        nama: data.nama || '',
        sejarah: data.sejarah || '',
        visi: data.visi || '',
        misi: data.misi || '',
        alamat: data.alamat || '',
        no_wa: data.no_wa || '',
        instagram: data.instagram || '',
      })
    }
    setLoading(false)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    
    try {
      if (id) {
        const { error } = await supabase.from('koperasi_profil').update(formData).eq('id', id)
        if (error) throw error
      } else {
        const { error } = await supabase.from('koperasi_profil').insert([formData])
        if (error) throw error
      }
      toast('Profil koperasi berhasil diperbarui', 'success')
      fetchData()
    } catch (error: any) {
      toast(error.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="text-center py-10">Memuat data...</div>
  }

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Profil Koperasi</h1>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Koperasi *</label>
            <input 
              type="text" 
              name="nama"
              required 
              value={formData.nama} 
              onChange={handleChange} 
              className="w-full p-2 border rounded-md" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sejarah</label>
            <textarea 
              name="sejarah"
              rows={4} 
              value={formData.sejarah} 
              onChange={handleChange} 
              className="w-full p-2 border rounded-md"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Visi</label>
              <textarea 
                name="visi"
                rows={4} 
                value={formData.visi} 
                onChange={handleChange} 
                className="w-full p-2 border rounded-md"
              ></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Misi</label>
              <textarea 
                name="misi"
                rows={4} 
                value={formData.misi} 
                onChange={handleChange} 
                className="w-full p-2 border rounded-md"
              ></textarea>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Alamat Lengkap</label>
            <textarea 
              name="alamat"
              rows={2} 
              value={formData.alamat} 
              onChange={handleChange} 
              className="w-full p-2 border rounded-md"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nomor WhatsApp (Contoh: 62812...)</label>
              <input 
                type="text" 
                name="no_wa"
                value={formData.no_wa} 
                onChange={handleChange} 
                className="w-full p-2 border rounded-md" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Akun Instagram</label>
              <input 
                type="text" 
                name="instagram"
                value={formData.instagram} 
                onChange={handleChange} 
                className="w-full p-2 border rounded-md" 
                placeholder="@username"
              />
            </div>
          </div>

          <div className="pt-4 border-t flex justify-end">
            <button 
              type="submit" 
              disabled={saving}
              className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 disabled:opacity-50"
            >
              {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
