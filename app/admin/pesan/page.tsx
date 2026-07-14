'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useToast } from '@/components/Toast'

export default function AdminPesanPage() {
  const [messages, setMessages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()
  const { toast } = useToast()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    const { data } = await supabase.from('pesan_masuk').select('*').order('created_at', { ascending: false })
    if (data) setMessages(data)
    setLoading(false)
  }

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const { error } = await supabase.from('pesan_masuk').update({ status: newStatus }).eq('id', id)
      if (error) throw error
      toast('Status pesan diperbarui', 'success')
      fetchData()
    } catch (error: any) {
      toast(error.message, 'error')
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'baru':
        return <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium">Baru</span>
      case 'dibaca':
        return <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">Dibaca</span>
      case 'ditindaklanjuti':
        return <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">Ditindaklanjuti</span>
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full font-medium">{status}</span>
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Pesan Masuk</h1>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="text-center py-10 text-gray-500">Memuat data...</div>
        ) : messages.length === 0 ? (
          <div className="text-center py-10 text-gray-500">Belum ada pesan masuk</div>
        ) : (
          <div className="divide-y divide-gray-200">
            {messages.map((pesan) => (
              <div key={pesan.id} className={`p-6 ${pesan.status === 'baru' ? 'bg-blue-50/30' : ''}`}>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-lg text-gray-900">{pesan.nama}</h3>
                      {getStatusBadge(pesan.status)}
                    </div>
                    <div className="text-sm text-gray-500 mb-4 flex gap-4">
                      <span>WA: {pesan.no_wa || '-'}</span>
                      <span>•</span>
                      <span>{new Date(pesan.created_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-md text-gray-700 whitespace-pre-wrap">
                      {pesan.pesan}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <select
                      value={pesan.status || 'baru'}
                      onChange={(e) => handleUpdateStatus(pesan.id, e.target.value)}
                      className="text-sm border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring-primary py-2 px-3 border"
                    >
                      <option value="baru">Baru</option>
                      <option value="dibaca">Dibaca</option>
                      <option value="ditindaklanjuti">Ditindaklanjuti</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
