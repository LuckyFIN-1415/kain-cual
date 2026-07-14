'use client'

import { useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Upload, X, Loader2 } from 'lucide-react'
import { useToast } from './Toast'
import Image from 'next/image'

interface ImageUploadFieldProps {
  value: string | string[]
  onChange: (url: string | string[]) => void
  multiple?: boolean
  bucket?: string
}

export function ImageUploadField({ value, onChange, multiple = false, bucket = 'uploads' }: ImageUploadFieldProps) {
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const supabase = createClient()
  const { toast } = useToast()

  const urls = Array.isArray(value) ? value : (value ? [value] : [])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    const newUrls: string[] = []

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const fileExt = file.name.split('.').pop()
        const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`
        const filePath = `${fileName}`

        const { error: uploadError } = await supabase.storage
          .from(bucket)
          .upload(filePath, file)

        if (uploadError) {
          throw uploadError
        }

        const { data } = supabase.storage.from(bucket).getPublicUrl(filePath)
        newUrls.push(data.publicUrl)
      }

      if (multiple) {
        onChange([...urls, ...newUrls])
      } else {
        onChange(newUrls[0])
      }
      
      toast('Berhasil mengunggah gambar', 'success')
    } catch (error: any) {
      toast(`Gagal mengunggah: ${error.message}`, 'error')
    } finally {
      setIsUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleRemove = (urlToRemove: string) => {
    if (multiple) {
      onChange(urls.filter((url) => url !== urlToRemove))
    } else {
      onChange('')
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4">
        {urls.map((url, index) => (
          <div key={index} className="relative w-32 h-32 rounded-md border border-foreground/10 overflow-hidden group bg-foreground/5">
            <Image src={url} alt={`Upload ${index}`} fill className="object-cover" />
            <button
              type="button"
              onClick={() => handleRemove(url)}
              className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        
        {(!urls.length || multiple) && (
          <div
            onClick={() => !isUploading && fileInputRef.current?.click()}
            className={`w-32 h-32 rounded-md border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors ${
              isUploading ? 'border-foreground/20 bg-foreground/5 cursor-not-allowed' : 'border-foreground/20 hover:border-primary hover:bg-foreground/5'
            }`}
          >
            {isUploading ? (
              <Loader2 className="animate-spin text-foreground/50 mb-2" />
            ) : (
              <Upload className="text-foreground/50 mb-2" />
            )}
            <span className="text-xs text-foreground/50 text-center px-2">
              {isUploading ? 'Mengunggah...' : 'Pilih Gambar'}
            </span>
          </div>
        )}
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleUpload}
        accept="image/*"
        multiple={multiple}
        className="hidden"
      />
    </div>
  )
}
