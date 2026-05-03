const steps = [
  {
    num: '1',
    title: 'Ölçü Gönderme',
    duration: '5 Dakika',
    desc: 'WhatsApp veya e-posta üzerinden pencere net iç boşluğunu ölçün ve gönderin. Kasanın derinliği, profil tipi ve renk tercihinizi bildirin. Ölçü alma rehberi PDF olarak anında paylaşılır.',
    detail: 'İstanbul\'dan Münih\'e, Ankara\'dan Amsterdam\'a — fark etmez. Dijital ölçü formu doldurulduğunda üretim süreci başlar.',
  },
  {
    num: '2',
    title: 'Teknik İnceleme & Teklif',
    duration: 'Aynı İş Günü',
    desc: 'Ekibimiz gelen ölçüleri CNC yazılımına girer. Profil kesim planı çıkarılır, malzeme seçimi onaylanır. Fiyat teklifi aynı gün tarafınıza iletilir.',
    detail: 'Hiçbir teklif yaklaşık değildir; her biri ölçüye özel hesaplanmış sabit fiyattır.',
  },
  {
    num: '3',
    title: 'Üretim',
    duration: '2–4 İş Günü',
    desc: 'Onaylanan teklife göre profiller CNC\'de kesilir. Tül makina gerimle çerçevelere yerleştirilir. Köşe birleştirmeler kalıpla sıkıştırılır, tüm birleşim noktaları kontrol edilir.',
    detail: 'Üretim sürecinde her parti bir test penceresiyle doğrulanır. Sadece geçen ürünler paketlenir.',
  },
  {
    num: '4',
    title: 'Paketleme & Kargo',
    duration: '1 İş Günü',
    desc: 'Her profil özel karton kanalına yerleştirilir. Köşeler şişme köpükle sabitlenir. Kargo takip numarası sipariş sahibine SMS ve WhatsApp ile gönderilir.',
    detail: 'Türkiye içinde standart kargo, Avrupa\'ya ekspres uluslararası taşıma kullanılır.',
  },
  {
    num: '5',
    title: 'Teslimat & Montaj',
    duration: 'Kapıya Teslim',
    desc: 'Türkiye\'nin tüm illerinde adrese teslimat yapılır. Montaj talep edilirse ekip randevu belirlenir. Avrupa siparişleri 4–10 iş günü içinde kapıya ulaşır.',
    detail: 'Montaj sonrası kısa test videosu çekilir ve firmaya iletilir; her şey yerli yerinde.',
  },
]

export default function Process() {
  return (
    <section id="surec" className="section-pad" style={{ background: '#ffffff' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-14">
          <span className="accent-line mb-4" />
          <h2 className="font-black text-4xl md:text-5xl leading-tight mb-4" style={{ color: '#404e5e' }}>
            Nasıl Çalışıyoruz?
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: '#5a6b7d' }}>
            Ölçü gönderme anından montaja kadar beş net adım. Her aşamada bilgi akışı sağlanır; sürecin neresinde olduğunuzu her zaman bilirsiniz.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical connector line */}
          <div
            className="absolute left-6 md:left-8 top-12 bottom-12 w-0.5 hidden md:block"
            style={{ background: 'linear-gradient(to bottom, #83bd81, #404e5e)' }}
            aria-hidden="true"
          />

          <div className="space-y-8">
            {steps.map((s, i) => (
              <div key={s.num} className="flex items-start gap-6 md:gap-10">
                {/* Circle */}
                <div
                  className="step-circle flex-shrink-0 relative z-10"
                  style={{
                    background: i === 0 ? '#83bd81' : i < 3 ? '#5a9358' : '#404e5e',
                  }}
                >
                  {s.num}
                </div>

                {/* Content */}
                <div
                  className="flex-1 rounded-2xl p-6 border"
                  style={{ borderColor: '#e9ecf0', background: '#f7f9f7' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="font-bold text-lg" style={{ color: '#404e5e' }}>{s.title}</h3>
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{ background: '#edf6ec', color: '#3b6339' }}
                    >
                      {s.duration}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed mb-3" style={{ color: '#5a6b7d' }}>{s.desc}</p>
                  <p
                    className="text-xs leading-relaxed italic border-l-2 pl-3"
                    style={{ color: '#83bd81', borderColor: '#83bd81' }}
                  >
                    {s.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-12 rounded-2xl p-8 text-center"
          style={{ background: 'linear-gradient(135deg, #edf6ec, #f0f8ef)' }}
        >
          <h3 className="font-bold text-xl mb-3" style={{ color: '#404e5e' }}>
            Hemen başlayın — ölçü göndermek 5 dakikanızı almaz
          </h3>
          <p className="text-sm mb-5" style={{ color: '#5a6b7d' }}>
            Kasanın iç boşluğunu ölçün, fotoğrafla gönderin. Teklifiniz bugün hazır.
          </p>
          <a
            href="https://wa.me/905403363873?text=Merhaba,%20ölçü%20göndermek%20istiyorum,%20sineklik%20teklifi%20alabilir%20miyim?"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-bold text-sm shadow hover:shadow-lg transition-all"
            style={{ background: '#83bd81' }}
          >
            Ölçü Gönder &amp; Teklif Al
          </a>
        </div>
      </div>
    </section>
  )
}
