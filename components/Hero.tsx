'use client'

import { useEffect, useRef, useState } from 'react'

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          let start = 0
          const step = target / 60
          const timer = setInterval(() => {
            start += step
            if (start >= target) { setCount(target); clearInterval(timer) }
            else setCount(Math.floor(start))
          }, 18)
        }
      },
      { threshold: 0.4 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #f7f9f7 0%, #ffffff 50%, #f0f6f0 100%)' }}
    >
      {/* Background geometric shapes */}
      <div
        className="absolute top-0 right-0 w-[55%] h-full opacity-40 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at 80% 30%, #d4eccc 0%, transparent 60%), radial-gradient(ellipse at 60% 80%, #c8e5c6 0%, transparent 50%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 pointer-events-none"
        aria-hidden="true"
        style={{ background: '#83bd81', filter: 'blur(60px)' }}
      />

      {/* Decorative grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage: 'linear-gradient(#404e5e 1px, transparent 1px), linear-gradient(90deg, #404e5e 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-20 md:pt-36 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left — Content */}
          <div className="relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 border"
              style={{ borderColor: '#83bd81', color: '#3b6339', background: '#edf6ec' }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#83bd81' }} />
              Türkiye Üretimi · Montaj Dahil · Avrupa Teslimat
            </div>

            {/* H1 */}
            <h1 className="font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight mb-6"
              style={{ color: '#404e5e' }}>
              <span className="block">Pencereye</span>
              <span className="relative inline-block">
                <span style={{ color: '#83bd81' }}>İçten Tutunan</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 10C50 4 120 2 180 5C220 7 260 4 298 6"
                    stroke="#83bd81"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.4"
                  />
                </svg>
              </span>
              <span className="block mt-1">Sineklik Sistemi</span>
            </h1>

            {/* Lead paragraph */}
            <p className="text-lg leading-relaxed mb-4 max-w-xl" style={{ color: '#5a6b7d' }}>
              <strong>Fenetre Systems</strong>, Gebze fabrikasında ürettiği{' '}
              <a href="/" className="font-semibold hover:underline" style={{ color: '#404e5e' }}>
                içten takmalı sineklik
              </a>{' '}
              sistemlerini Türkiye'nin 81 iline montajlı olarak ulaştırıyor.
            </p>
            <p className="text-base leading-relaxed mb-8 max-w-xl" style={{ color: '#5a6b7d' }}>
              Her profil milimetrik kesilir, her köşe birleştirme test edilir. Avrupa'ya 4–10 iş günü içinde
              adres kapısına teslim yapılır; montaj ekibi sizi bekliyor.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href="https://wa.me/905403363873?text=Merhaba,%20içten%20takmalı%20sineklik%20için%20fiyat%20teklifi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                style={{ background: '#83bd81' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Ücretsiz Teklif Al
              </a>
              <a
                href="tel:+905403363873"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-bold text-sm border-2 hover:bg-gray-50 transition-colors"
                style={{ borderColor: '#404e5e', color: '#404e5e' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.24h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.54-.54a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Hemen Ara
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-sm">
              {[
                { value: 81, suffix: '+', label: 'İl Teslimat' },
                { value: 10, suffix: ' Yıl', label: 'Deneyim' },
                { value: 32, suffix: ' Ülke', label: 'Avrupa Ağı' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-black text-3xl leading-none mb-1" style={{ color: '#83bd81' }}>
                    <CountUp target={s.value} suffix={s.suffix} />
                  </div>
                  <div className="text-xs font-medium" style={{ color: '#6b7a8d' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual */}
          <div className="relative hidden lg:flex items-center justify-center" aria-hidden="true">
            <div className="relative w-full max-w-[520px]">
              {/* Main window mockup */}
              <div
                className="relative rounded-3xl overflow-hidden shadow-2xl"
                style={{
                  background: 'linear-gradient(145deg, #e8f5e7 0%, #d4eccc 100%)',
                  aspectRatio: '4/5',
                }}
              >
                {/* Window frame simulation */}
                <div className="absolute inset-8 rounded-2xl border-4 border-white/70 shadow-inner">
                  {/* Grid mesh simulation */}
                  <div
                    className="absolute inset-0 rounded-xl opacity-30"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(64,78,94,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(64,78,94,0.4) 1px, transparent 1px)',
                      backgroundSize: '18px 18px',
                    }}
                  />
                  {/* Profile lines */}
                  <div className="absolute inset-0 flex flex-col">
                    <div className="h-[3px] bg-white/80 rounded" style={{ margin: '0' }} />
                  </div>
                  <div className="absolute inset-0 flex flex-row">
                    <div className="w-[3px] bg-white/80 rounded" />
                  </div>
                  {/* Clip label */}
                  <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3">
                    <div
                      className="px-3 py-1.5 rounded-full text-xs font-bold text-white shadow"
                      style={{ background: '#404e5e' }}
                    >
                      Alüminyum Profil
                    </div>
                    <div
                      className="px-3 py-1.5 rounded-full text-xs font-bold text-white shadow"
                      style={{ background: '#83bd81' }}
                    >
                      Fiberglas Tül
                    </div>
                  </div>
                </div>

                {/* Corner clips visual */}
                {[
                  'top-6 left-6',
                  'top-6 right-6',
                  'bottom-6 left-6',
                  'bottom-6 right-6',
                ].map((pos, i) => (
                  <div
                    key={i}
                    className={`absolute ${pos} w-5 h-5 rounded-full border-4 bg-white shadow-md`}
                    style={{ borderColor: '#404e5e' }}
                  />
                ))}

                {/* Decorative label */}
                <div className="absolute top-8 left-0 right-0 flex justify-center">
                  <div
                    className="px-4 py-2 rounded-xl text-sm font-bold text-white shadow-lg"
                    style={{ background: 'rgba(64,78,94,0.85)', backdropFilter: 'blur(8px)' }}
                  >
                    İçten Takmalı Sistem
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div
                className="absolute -left-10 top-1/4 bg-white rounded-2xl shadow-xl p-4 min-w-[160px]"
              >
                <div className="text-xs font-medium mb-1" style={{ color: '#6b7a8d' }}>Teslimat Süresi</div>
                <div className="font-bold text-lg" style={{ color: '#404e5e' }}>4–10 İş Günü</div>
                <div className="text-xs mt-1" style={{ color: '#83bd81' }}>🌍 Avrupa dahil</div>
              </div>

              <div
                className="absolute -right-8 bottom-1/4 bg-white rounded-2xl shadow-xl p-4 min-w-[140px]"
              >
                <div className="text-xs font-medium mb-1" style={{ color: '#6b7a8d' }}>Ürün Garantisi</div>
                <div className="font-bold text-lg" style={{ color: '#404e5e' }}>3 Yıl</div>
                <div className="text-xs mt-1" style={{ color: '#83bd81' }}>✓ Profil & mekanizma</div>
              </div>

              <div
                className="absolute -right-4 top-8 bg-white rounded-2xl shadow-xl p-3"
              >
                <div className="text-xs font-medium" style={{ color: '#6b7a8d' }}>Üretim</div>
                <div className="font-bold text-sm" style={{ color: '#404e5e' }}>Gebze, Kocaeli</div>
                <div className="text-xs" style={{ color: '#83bd81' }}>🇹🇷 Türkiye</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom scroll hint */}
        <div className="flex justify-center mt-16">
          <a
            href="#urunler"
            className="flex flex-col items-center gap-2 text-xs font-medium opacity-50 hover:opacity-80 transition-opacity"
            style={{ color: '#404e5e' }}
            aria-label="Ürünlere git"
          >
            <span>Ürünleri İncele</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-bounce">
              <path d="M7 13l5 5 5-5" />
              <path d="M7 6l5 5 5-5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
