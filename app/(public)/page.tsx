import Link from 'next/link'
import { ArrowRight, Award, ChevronRight } from 'lucide-react'

// Inline SVG motif component for structural decoration
function TenunMotifBorder({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="100%"
      height="24"
      viewBox="0 0 400 24"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Repeating diamond-lozenge motif inspired by Cual weave patterns */}
      {Array.from({ length: 25 }).map((_, i) => (
        <g key={i} transform={`translate(${i * 16}, 0)`}>
          <polygon
            points="8,1 15,8 8,15 1,8"
            fill="none"
            stroke="#d4af37"
            strokeWidth="0.8"
            opacity="0.6"
          />
          <circle cx="8" cy="8" r="1.2" fill="#d4af37" opacity="0.4" />
        </g>
      ))}
      {/* Top & bottom border lines */}
      <line x1="0" y1="0.5" x2="400" y2="0.5" stroke="#d4af37" strokeWidth="0.5" opacity="0.4" />
      <line x1="0" y1="23.5" x2="400" y2="23.5" stroke="#d4af37" strokeWidth="0.5" opacity="0.4" />
    </svg>
  )
}

// Vertical motif strip for side decoration
function TenunMotifVertical({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="100%"
      viewBox="0 0 24 400"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {Array.from({ length: 25 }).map((_, i) => (
        <g key={i} transform={`translate(0, ${i * 16})`}>
          <polygon
            points="12,1 23,8 12,15 1,8"
            fill="none"
            stroke="#d4af37"
            strokeWidth="0.8"
            opacity="0.5"
          />
          <circle cx="12" cy="8" r="1" fill="#d4af37" opacity="0.35" />
        </g>
      ))}
    </svg>
  )
}

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">

      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-[85vh] flex items-end overflow-hidden bg-ink">
        {/* Background: dark maroon gradient + tenun SVG pattern texture */}
        <div className="absolute inset-0 cta-gradient opacity-90" />
        <div className="absolute inset-0 tenun-pattern-dark" />

        {/* Vertical motif strips on sides */}
        <div className="absolute left-0 top-0 bottom-0 w-8 opacity-60">
          <TenunMotifVertical className="h-full" />
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-8 opacity-60 rotate-180">
          <TenunMotifVertical className="h-full" />
        </div>

        {/* Decorative gold arc top-right */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-5 bg-secondary -translate-y-1/2 translate-x-1/3 pointer-events-none" />

        {/* Content: bottom-aligned, left-heavy layout */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 pt-24 pb-14">
          {/* Badge CSR */}
          <div className="inline-flex items-center gap-2 border border-secondary/40 bg-secondary/10 text-secondary px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-6">
            <Award size={12} />
            Mitra Binaan CSR PT Timah (Persero) Tbk
          </div>

          {/* Headline */}
          <h1
            className="heading-display text-white text-5xl md:text-7xl font-bold leading-none mb-3"
            style={{ letterSpacing: '0.1em' }}
          >
            Mahakarya
            <br />
            <em className="text-secondary not-italic italic" style={{ fontStyle: 'italic' }}>
              Tenun Cual
            </em>
            <br />
            <span className="text-3xl md:text-4xl font-normal tracking-widest text-white/70">
              Bangka Belitung
            </span>
          </h1>

          {/* Motif divider line */}
          <div className="flex items-center gap-3 my-6 max-w-xl">
            <span className="text-secondary text-xl">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-secondary/60 to-transparent" />
            <span className="text-secondary/50 text-xs">✦</span>
          </div>

          {/* Sub & CTAs */}
          <p className="text-white/75 text-base md:text-lg mb-8 max-w-lg leading-relaxed font-light">
            Melestarikan warisan akulturasi Melayu–Tionghoa melalui setiap helai benang emas
            yang terjalin indah.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/produk"
              className="inline-flex items-center gap-3 bg-secondary text-secondary-foreground hover:bg-secondary-light px-7 py-3 font-semibold text-sm tracking-wider uppercase transition-all hover:shadow-lg hover:shadow-secondary/20 hover:-translate-y-0.5"
            >
              Lihat Koleksi
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/kontak"
              className="inline-flex items-center gap-3 border border-white/30 text-white hover:border-secondary hover:text-secondary px-7 py-3 font-medium text-sm tracking-wider uppercase transition-all"
            >
              Pesan Khusus
            </Link>
          </div>
        </div>

        {/* Bottom motif border */}
        <div className="absolute bottom-0 left-0 right-0">
          <TenunMotifBorder />
        </div>
      </section>

      {/* ── TENTANG — 2-kolom asymmetric ──────────────────────── */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch">

            {/* Kiri: Teks utama */}
            <div className="pr-0 md:pr-16 py-8 flex flex-col justify-center">
              {/* Kategori label */}
              <p className="text-secondary text-xs font-bold tracking-[0.3em] uppercase mb-4">
                Tentang Koperasi
              </p>

              <h2
                className="heading-display text-primary text-4xl md:text-5xl font-bold leading-tight mb-6"
                style={{ letterSpacing: '0.07em' }}
              >
                Koperasi
                <br />
                <em className="italic" style={{ fontStyle: 'italic' }}>
                  "Maslina"
                </em>
              </h2>

              {/* Gold accent bar — kiri, bukan center */}
              <div className="w-16 h-0.5 bg-secondary mb-8" />

              <p className="text-foreground/75 leading-relaxed mb-5 text-base">
                Koperasi Tenun Cual Khas Bangka{' '}
                <span className="text-primary font-medium">"Maslina"</span> merupakan mitra
                binaan program CSR PT Timah (Persero) Tbk yang berdedikasi melestarikan kain
                Cual — tenun khas Bangka Belitung dengan motif yang mencerminkan akulturasi
                budaya <em>Melayu</em> dan <em>Tionghoa</em> yang harmonis di pulau ini.
              </p>
              <p className="text-foreground/60 leading-relaxed mb-8 text-sm">
                Setiap helai kain dikerjakan tangan oleh perajin berpengalaman, menggunakan
                benang pilihan dan pewarna alami yang mewarisi teknik leluhur berabad-abad.
              </p>

              <Link
                href="/tentang"
                className="inline-flex items-center gap-2 text-primary hover:text-secondary font-semibold text-sm tracking-wider uppercase transition-colors group"
              >
                Baca Selengkapnya
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Kanan: Visual dekoratif — bukan foto generic */}
            <div className="relative min-h-[360px] md:min-h-0 flex items-stretch">
              {/* Main box dengan heritage-frame CSS effect */}
              <div className="heritage-frame tenun-pattern w-full relative flex flex-col items-center justify-center p-12 overflow-hidden">

                {/* Large decorative text */}
                <div
                  className="heading-display text-primary/8 text-[120px] md:text-[160px] font-bold leading-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
                  style={{ letterSpacing: '-0.02em', color: 'rgba(122,0,22,0.06)' }}
                  aria-hidden="true"
                >
                  CUAL
                </div>

                {/* Centered emblem */}
                <div className="relative z-10 text-center">
                  <div className="inline-flex flex-col items-center">
                    <span className="text-secondary text-5xl mb-3" aria-hidden="true">✦</span>
                    <p
                      className="heading-display text-primary text-lg font-bold tracking-[0.2em] uppercase mb-1"
                    >
                      Tenun Cual
                    </p>
                    <p className="text-foreground/40 text-xs tracking-[0.3em] uppercase">
                      Bangka Belitung
                    </p>
                    <div className="motif-divider w-32 my-4">
                      <span className="text-secondary/60 text-xs">✦</span>
                    </div>
                    <p className="text-foreground/50 text-xs leading-relaxed max-w-[180px] text-center italic">
                      Warisan Akulturasi Melayu & Tionghoa
                    </p>
                  </div>
                </div>

                {/* Corner ornaments */}
                <span className="absolute top-3 left-3 text-secondary/40 text-xl" aria-hidden="true">✦</span>
                <span className="absolute top-3 right-3 text-secondary/40 text-xl" aria-hidden="true">✦</span>
                <span className="absolute bottom-3 left-3 text-secondary/40 text-xl" aria-hidden="true">✦</span>
                <span className="absolute bottom-3 right-3 text-secondary/40 text-xl" aria-hidden="true">✦</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MOTIF DIVIDER ─────────────────────────────────────── */}
      <div className="relative overflow-hidden">
        <TenunMotifBorder />
      </div>

      {/* ── KEUNGGULAN — 3 kolom, left-right alternating accents ─ */}
      <section className="py-20 bg-foreground/[0.02]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header — rata kiri */}
          <div className="mb-14">
            <p className="text-secondary text-xs font-bold tracking-[0.3em] uppercase mb-3">
              Mengapa Pilih Kami
            </p>
            <h2
              className="heading-display text-primary text-3xl md:text-4xl font-bold"
              style={{ letterSpacing: '0.07em' }}
            >
              Nilai yang Kami Jaga
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                symbol: '✦',
                title: 'Motif Autentik',
                body: 'Setiap motif kain Cual dirancang berdasarkan pola tradisional turun-temurun — tidak ada yang sekadar replikasi.',
              },
              {
                symbol: '❋',
                title: 'Tangan Perajin Lokal',
                body: 'Seluruh produk dikerjakan oleh perajin asli Bangka yang telah mewarisi keahlian tenun selama generasi.',
              },
              {
                symbol: '◈',
                title: 'Bina PT Timah',
                body: 'Didukung langsung oleh program CSR PT Timah (Persero) Tbk, menjamin kualitas, keberlangsungan, dan pemberdayaan.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="heritage-frame bg-background p-8 flex flex-col gap-4 hover:shadow-md transition-shadow group"
              >
                <span className="text-secondary text-2xl" aria-hidden="true">{item.symbol}</span>
                <h3
                  className="heading-display text-primary text-xl font-bold"
                  style={{ letterSpacing: '0.06em' }}
                >
                  {item.title}
                </h3>
                <p className="text-foreground/65 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MOTIF DIVIDER ─────────────────────────────────────── */}
      <div className="relative overflow-hidden">
        <TenunMotifBorder />
      </div>

      {/* ── CTA BANNER — gradient tekstur, bukan flat solid ────── */}
      <section className="relative py-20 overflow-hidden">
        {/* Gradient dark maroon–black */}
        <div className="absolute inset-0 cta-gradient" />
        {/* Tenun pattern overlay */}
        <div className="absolute inset-0 tenun-pattern-dark" />
        {/* Soft gold glow top-left */}
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-8 md:px-16">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10">

            {/* Kiri: teks */}
            <div className="flex-1">
              <p className="text-secondary/70 text-xs font-bold tracking-[0.3em] uppercase mb-4">
                Pesan Sekarang
              </p>
              <h2
                className="heading-display text-white text-3xl md:text-5xl font-bold leading-tight mb-4"
                style={{ letterSpacing: '0.08em' }}
              >
                Tertarik dengan
                <br />
                <em className="text-secondary italic" style={{ fontStyle: 'italic' }}>
                  Kain Cual Kami?
                </em>
              </h2>
              <div className="w-12 h-px bg-secondary/50 mb-6" />
              <p className="text-white/65 max-w-md text-sm leading-relaxed">
                Kami menerima pesanan khusus untuk seragam instansi, suvenir pernikahan,
                dan berbagai kebutuhan lainnya — dengan motif dan ukuran yang dapat disesuaikan.
              </p>
            </div>

            {/* Kanan: CTA box dengan heritage frame */}
            <div className="heritage-frame p-8 flex flex-col items-center gap-6 min-w-[240px]">
              <span className="text-secondary text-3xl" aria-hidden="true">✦</span>
              <Link
                href="/kontak"
                className="inline-block bg-secondary text-secondary-foreground hover:bg-secondary-light font-bold text-sm tracking-widest uppercase px-8 py-4 transition-all hover:shadow-lg hover:shadow-secondary/30 hover:-translate-y-0.5 text-center"
              >
                Hubungi Kami
              </Link>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-secondary text-xs tracking-wider uppercase transition-colors inline-flex items-center gap-2"
              >
                atau via WhatsApp →
              </a>
            </div>

          </div>
        </div>

        {/* Top motif border */}
        <div className="absolute top-0 left-0 right-0">
          <TenunMotifBorder />
        </div>
        {/* Bottom motif border */}
        <div className="absolute bottom-0 left-0 right-0">
          <TenunMotifBorder />
        </div>
      </section>

    </div>
  )
}
