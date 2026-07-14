import { createClient } from '@/lib/supabase/server'
import { MapPin, Phone, Link as LinkIcon, Send } from 'lucide-react'
import { revalidatePath } from 'next/cache'

export const revalidate = 60

export default async function KontakPage() {
  const supabase = await createClient()

  const { data: profil } = await supabase
    .from('koperasi_profil')
    .select('*')
    .single()

  async function submitPesan(formData: FormData) {
    'use server'
    
    const nama = formData.get('nama') as string
    const no_wa = formData.get('no_wa') as string
    const pesan = formData.get('pesan') as string

    if (!nama || !pesan) return

    const supabaseServer = await createClient()
    
    await supabaseServer
      .from('pesan_masuk')
      .insert([
        { nama, no_wa, pesan }
      ])
      
    // Redirect or show success (since we are using server action in same file, we can't easily show a toast directly without client component, so we'll just revalidate and maybe use a client component wrapper. For simplicity, let's just make it a client component form so we can use our Toast).
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-secondary">Hubungi Kami</h1>
          <p className="text-lg opacity-90">Kunjungi galeri kami atau kirimkan pesan untuk informasi lebih lanjut.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Informasi Kontak */}
          <div>
            <h2 className="font-serif text-3xl font-bold text-primary mb-6">Informasi Kontak</h2>
            <div className="w-16 h-1 bg-secondary mb-10" />
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-secondary/20 p-3 rounded-full text-secondary-foreground mt-1">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Alamat</h3>
                  <p className="text-foreground/80 leading-relaxed whitespace-pre-wrap">
                    {profil?.alamat || 'Jl. Sudirman No. 123, Pangkalpinang, Bangka Belitung'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-secondary/20 p-3 rounded-full text-secondary-foreground mt-1">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Telepon / WhatsApp</h3>
                  <p className="text-foreground/80 mb-2">
                    {profil?.no_wa || '6281234567890'}
                  </p>
                  <a 
                    href={`https://wa.me/${profil?.no_wa || '6281234567890'}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-green-600 hover:text-green-700 hover:underline"
                  >
                    Chat via WhatsApp &rarr;
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-secondary/20 p-3 rounded-full text-secondary-foreground mt-1">
                  <LinkIcon size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Instagram</h3>
                  <p className="text-foreground/80 mb-2">
                    {profil?.instagram || '@tenuncualmaslina'}
                  </p>
                  <a 
                    href={`https://instagram.com/${(profil?.instagram || '').replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-secondary hover:underline"
                  >
                    Kunjungi Instagram &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form Pesan */}
          <div className="bg-white p-8 rounded-xl shadow-lg border border-foreground/5">
            <h2 className="font-serif text-2xl font-bold text-primary mb-2">Kirim Pesan</h2>
            <p className="text-foreground/60 mb-6">Tinggalkan pesan Anda, kami akan segera meresponnya.</p>
            
            <form action={submitPesan} className="space-y-4">
              <div>
                <label htmlFor="nama" className="block text-sm font-medium text-foreground/80 mb-1">Nama Lengkap</label>
                <input 
                  type="text" 
                  id="nama" 
                  name="nama" 
                  required 
                  className="w-full px-4 py-2 border border-foreground/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Masukkan nama Anda"
                />
              </div>
              
              <div>
                <label htmlFor="no_wa" className="block text-sm font-medium text-foreground/80 mb-1">Nomor WhatsApp</label>
                <input 
                  type="text" 
                  id="no_wa" 
                  name="no_wa" 
                  className="w-full px-4 py-2 border border-foreground/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Contoh: 081234567890"
                />
              </div>
              
              <div>
                <label htmlFor="pesan" className="block text-sm font-medium text-foreground/80 mb-1">Pesan</label>
                <textarea 
                  id="pesan" 
                  name="pesan" 
                  rows={4} 
                  required 
                  className="w-full px-4 py-2 border border-foreground/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Tuliskan pesan Anda di sini..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium py-3 rounded-md transition-colors flex items-center justify-center gap-2"
              >
                <Send size={18} />
                Kirim Pesan
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  )
}
