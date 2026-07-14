export function Footer() {
  return (
    <footer className="bg-foreground text-background py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif font-bold text-xl mb-4 text-secondary">
              Koperasi Tenun Cual Khas Bangka "Maslina"
            </h3>
            <p className="text-sm text-background/80">
              Mitra binaan CSR PT Timah (Persero) Tbk yang melestarikan kain Cual, tenun khas Bangka Belitung.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Tautan</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li><a href="/tentang" className="hover:text-secondary transition-colors">Tentang Kami</a></li>
              <li><a href="/produk" className="hover:text-secondary transition-colors">Produk</a></li>
              <li><a href="/galeri" className="hover:text-secondary transition-colors">Galeri</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Kontak</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>Jl. Sudirman No. 123, Pangkalpinang</li>
              <li>Bangka Belitung, Indonesia</li>
              <li><a href="/kontak" className="text-secondary hover:underline">Hubungi Kami</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-background/20 mt-8 pt-8 text-center text-sm text-background/60">
          &copy; {new Date().getFullYear()} Koperasi Tenun Cual Khas Bangka "Maslina". All rights reserved.
        </div>
      </div>
    </footer>
  )
}
