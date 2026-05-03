export default function CTA() {
  return (
    <section
      className="relative overflow-hidden py-24"
      style={{ background: 'linear-gradient(135deg, #404e5e 0%, #2d3847 100%)' }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        aria-hidden="true"
        style={{ background: '#83bd81', filter: 'blur(80px)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5 pointer-events-none"
        aria-hidden="true"
        style={{ background: '#83bd81', filter: 'blur(60px)' }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6"
          style={{ background: 'rgba(131,189,129,0.15)', color: '#83bd81', border: '1px solid rgba(131,189,129,0.3)' }}
        >
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#83bd81' }} />
          Aynı gün teklif · Montaj dahil · 3 yıl garanti
        </div>

        <h2 className="font-black text-4xl md:text-5xl text-white leading-tight mb-6">
          Ölçünüzü Gönderin,
          <span style={{ color: '#83bd81' }}> Teklifiniz Hazır</span>
        </h2>

        <p className="text-lg text-white/70 leading-relaxed mb-4 max-w-2xl mx-auto">
          Pencere kasasının iç boşluk ölçüsünü gönderin. Yeter. Teklif aynı iş günü, montaj ekranızın karşısındayken hazırlanır.
        </p>
        <p className="text-base text-white/60 leading-relaxed mb-10 max-w-2xl mx-auto">
          Türkiye'nin 81 iline ve Avrupa'nın tüm ülkelerine sipariş alınıyor.{' '}
          <a href="/" className="text-white/80 font-semibold hover:text-white transition-colors underline">
            Sineklik sistemleri
          </a>{' '}
          ile{' '}
          <a href="/" className="text-white/80 font-semibold hover:text-white transition-colors underline">
            plise perde
          </a>{' '}
          dahil tüm ürünlerde geçerlidir.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a
            href="https://wa.me/905403363873?text=Merhaba,%20sineklik%20için%20teklif%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-white text-base shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
            style={{ background: '#83bd81' }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp ile Teklif Al
          </a>
          <a
            href="tel:+905403363873"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-white text-base border-2 border-white/20 hover:border-white/40 transition-all"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.24h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.54-.54a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            +90 540 336 3873
          </a>
          <a
            href="https://wa.me/905403363873?text=Merhaba,%20bayilik%20başvurusu%20yapmak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-sm border border-[#83bd81]/40 text-[#83bd81] hover:bg-[#83bd81]/10 transition-all"
          >
            Bayilik Başvurusu
          </a>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-white/50">
          <span>✓ Ücretsiz ölçü danışmanlığı</span>
          <span>✓ Aynı gün fiyat teklifi</span>
          <span>✓ 3 yıl imalat garantisi</span>
          <span>✓ Montaj dahil seçenek</span>
        </div>
      </div>
    </section>
  )
}
