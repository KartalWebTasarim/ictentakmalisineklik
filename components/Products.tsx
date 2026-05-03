const products = [
  {
    id: 'sineklik',
    slug: 'sineklik',
    title: 'Sineklik',
    subtitle: 'Sabit Alüminyum Çerçeve',
    color: '#edf6ec',
    accent: '#83bd81',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="2" width="28" height="28" rx="3" stroke="#83bd81" strokeWidth="2.5" fill="none"/>
        <line x1="2" y1="10" x2="30" y2="10" stroke="#83bd81" strokeWidth="1.5" opacity="0.5"/>
        <line x1="2" y1="18" x2="30" y2="18" stroke="#83bd81" strokeWidth="1.5" opacity="0.5"/>
        <line x1="2" y1="26" x2="30" y2="26" stroke="#83bd81" strokeWidth="1.5" opacity="0.5"/>
        <line x1="10" y1="2" x2="10" y2="30" stroke="#83bd81" strokeWidth="1.5" opacity="0.5"/>
        <line x1="18" y1="2" x2="18" y2="30" stroke="#83bd81" strokeWidth="1.5" opacity="0.5"/>
        <line x1="26" y1="2" x2="26" y2="30" stroke="#83bd81" strokeWidth="1.5" opacity="0.5"/>
      </svg>
    ),
    desc: 'Pencere kasasının iç yüzeyine klips bağlantısıyla tutunan sabit çerçeve sistemi. Alüminyum profil rijitliği, milimetrik ölçüm hassasiyetiyle birleştiğinde uzun yıllar boyunca gevşemez.',
    features: ['18 mm ve 27 mm profil seçeneği', 'Fiberglas veya paslanmaz tül', 'Klips montaj – alet gerektirmez', 'Beyaz, kahve, antrasit renk'],
  },
  {
    id: 'plise-sineklik',
    slug: 'plise-sineklik',
    title: 'Plise Sineklik',
    subtitle: 'Körüklü Katlama Sistemi',
    color: '#f0f4f8',
    accent: '#404e5e',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="2" width="28" height="28" rx="3" stroke="#404e5e" strokeWidth="2.5" fill="none"/>
        <path d="M8 8 L16 16 L8 24" stroke="#404e5e" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6"/>
        <path d="M16 8 L24 16 L16 24" stroke="#404e5e" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4"/>
      </svg>
    ),
    desc: 'Açılıp kapanabilen körüklü mekanizma. Yay sistemi pencere kapandığında tülü otomatik geri çeker. Tam açılıklık istendiğinde kenara toplanır; hiçbir kısıtlama kalmaz.',
    features: ['Yay destekli otomatik kapanma', 'Tek veya çift kanat seçeneği', 'PVC ray profili ile sessiz hareket', 'Balkon kapısına da uygulanır'],
  },
  {
    id: 'plise-perde',
    slug: 'plise-perde',
    title: 'Plise Perde',
    subtitle: 'Işık Kontrol Perdesi',
    color: '#faf8f4',
    accent: '#c4962a',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="2" width="24" height="4" rx="2" fill="#c4962a" opacity="0.7"/>
        <rect x="6" y="8" width="20" height="2.5" rx="1.2" fill="#c4962a" opacity="0.5"/>
        <rect x="6" y="13" width="20" height="2.5" rx="1.2" fill="#c4962a" opacity="0.4"/>
        <rect x="6" y="18" width="20" height="2.5" rx="1.2" fill="#c4962a" opacity="0.3"/>
        <rect x="6" y="23" width="20" height="2.5" rx="1.2" fill="#c4962a" opacity="0.2"/>
      </svg>
    ),
    desc: 'Polyester kumaşın körüklü katlanmasıyla elde edilen estetik perde sistemi. Işığı tam engeller ya da sadece filtreler; opaklık derecesi kumaş seçimiyle belirlenir.',
    features: ['Tam karartma veya filtre seçeneği', 'UV dirençli polyester kumaş', 'Daraltıldığında minimum yer kaplar', 'Banyoya da uygulanabilir'],
  },
  {
    id: 'jaluzi-perde',
    slug: 'jaluzi-perde',
    title: 'Jaluzi Perde',
    subtitle: 'Yatay Lamel Sistemi',
    color: '#f4f8f4',
    accent: '#5a9358',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="2" width="24" height="3" rx="1.5" fill="#5a9358"/>
        <rect x="4" y="8" width="24" height="3" rx="1.5" fill="#5a9358" opacity="0.8"/>
        <rect x="4" y="14" width="24" height="3" rx="1.5" fill="#5a9358" opacity="0.6"/>
        <rect x="4" y="20" width="24" height="3" rx="1.5" fill="#5a9358" opacity="0.4"/>
        <rect x="4" y="26" width="24" height="3" rx="1.5" fill="#5a9358" opacity="0.2"/>
      </svg>
    ),
    desc: 'Yatay lamellerle hem ışık hem gizliliği ayrı ayrı kontrol eden klasik sistem. Alüminyum lameller çizilmez, plastik tipler ise kolay temizlenen ekonomik seçenek sunar.',
    features: ['Alüminyum veya PVC lamel', '25 mm ve 50 mm lamel genişliği', 'Döndürme çubuğuyla açı ayarı', 'Ofis ve ticari alanlara ideal'],
  },
  {
    id: 'duet-perde',
    slug: 'duet-perde',
    title: 'Düet Perde',
    subtitle: 'Gün–Gece Sistemi',
    color: '#f8f6fc',
    accent: '#7b5ea7',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="4" width="24" height="24" rx="3" stroke="#7b5ea7" strokeWidth="2" fill="none"/>
        <rect x="4" y="4" width="24" height="5" rx="2" fill="#7b5ea7" opacity="0.7"/>
        <rect x="4" y="11" width="24" height="5" fill="#7b5ea7" opacity="0.2"/>
        <rect x="4" y="18" width="24" height="5" fill="#7b5ea7" opacity="0.7"/>
        <rect x="4" y="25" width="24" height="3" rx="1" fill="#7b5ea7" opacity="0.2"/>
      </svg>
    ),
    desc: 'Şeffaf ve opak kumaş şeritlerinin dönüşümlü diziliminden oluşan ileri seviye perde. Işık geçişini kademeli olarak ayarlayan bu mekanizma, gündüz mahremiyetle aydınlığı dengeler.',
    features: ['Şeffaf/opak şerit alternasyonu', 'Zincir kumanda veya motorlu seçenek', 'Maksimum ışık kademesi kontrolü', 'Modern iç mimari için ideal'],
  },
  {
    id: 'honeycomb-perde',
    slug: 'honeycomb-perde',
    title: 'Honeycomb Perde',
    subtitle: 'Petek Hücreli Isı Yalıtımı',
    color: '#fffbf0',
    accent: '#d97706',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <polygon points="16,3 21,8 21,16 16,21 11,16 11,8" stroke="#d97706" strokeWidth="2" fill="none"/>
        <polygon points="22,11 27,16 27,24 22,29 17,24 17,16" stroke="#d97706" strokeWidth="1.5" fill="none" opacity="0.6"/>
        <polygon points="10,11 15,16 15,24 10,29 5,24 5,16" stroke="#d97706" strokeWidth="1.5" fill="none" opacity="0.6"/>
      </svg>
    ),
    desc: 'Petek yapılı çift veya tek hücre kumaş. Hava ceplerindeki ısı tamponu, kış aylarında ısı kaybını, yaz döneminde ise güneş ısısı girişini belirgin biçimde azaltır.',
    features: ['Tek veya çift hücre seçeneği', 'Isı ve ses yalıtımı', 'Enerji sınıfı A standardı kumaş', 'Çatı pencerelerine de uygulanır'],
  },
  {
    id: 'zip-perde',
    slug: 'zip-perde',
    title: 'Zip Perde',
    subtitle: 'Fermuar Kenarlı Dış Mekan',
    color: '#f0f4f8',
    accent: '#2563eb',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="3" width="26" height="26" rx="3" stroke="#2563eb" strokeWidth="2" fill="none"/>
        <line x1="3" y1="3" x2="3" y2="29" stroke="#2563eb" strokeWidth="3" strokeLinecap="round"/>
        <line x1="29" y1="3" x2="29" y2="29" stroke="#2563eb" strokeWidth="3" strokeLinecap="round"/>
        <line x1="8" y1="10" x2="24" y2="10" stroke="#2563eb" strokeWidth="1.5" opacity="0.4"/>
        <line x1="8" y1="16" x2="24" y2="16" stroke="#2563eb" strokeWidth="1.5" opacity="0.4"/>
        <line x1="8" y1="22" x2="24" y2="22" stroke="#2563eb" strokeWidth="1.5" opacity="0.4"/>
      </svg>
    ),
    desc: 'Raylara kilitlenmiş fermuar sistemi sayesinde yan boşluk sıfırlanır. Rüzgara, yağmura ve böceklere karşı tam bariyer sağlayan bu sistem teras ve veranda uygulamalarında tercih edilir.',
    features: ['Fermuar kenar kilitleme', 'UV dirençli teknik kumaş', 'Rüzgar ve yağmur engeli', 'Motorlu veya manuel kumanda'],
  },
]

export default function Products() {
  return (
    <section id="urunler" className="section-pad" style={{ background: '#f7f9f7' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-14">
          <span className="accent-line mb-4" />
          <h2 className="font-black text-4xl md:text-5xl mb-4 leading-tight" style={{ color: '#404e5e' }}>
            Ürün Portföyümüz
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: '#5a6b7d' }}>
            Her biri farklı bir ihtiyacı karşılamak üzere tasarlandı.{' '}
            <a href="/" className="font-semibold hover:underline" style={{ color: '#404e5e' }}>
              Sineklik sistemleri
            </a>{' '}
            ile perde çözümlerini tek çatı altında sunuyoruz. Gebze fabrikasında ölçüye özel üretim yapılır.
          </p>
        </div>

        {/* Products grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {products.map((p) => (
            <article
              key={p.id}
              className="product-card rounded-2xl overflow-hidden border flex flex-col"
              style={{ borderColor: '#e9ecf0', background: '#ffffff' }}
            >
              {/* Card top accent */}
              <div className="h-1.5 w-full" style={{ background: p.accent }} />

              <div className="p-6 flex flex-col flex-1">
                {/* Icon + title */}
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="p-2.5 rounded-xl flex-shrink-0"
                    style={{ background: p.color }}
                  >
                    {p.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-base leading-tight" style={{ color: '#404e5e' }}>
                      <a href="/" className="hover:underline" style={{ color: '#404e5e' }}>
                        {p.title}
                      </a>
                    </h3>
                    <p className="text-xs mt-0.5" style={{ color: '#83bd81' }}>{p.subtitle}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: '#5a6b7d' }}>
                  {p.desc}
                </p>

                {/* Features */}
                <ul className="space-y-1.5 mb-5">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs" style={{ color: '#404e5e' }}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 flex-shrink-0" aria-hidden="true">
                        <circle cx="7" cy="7" r="6" fill="#83bd81" opacity="0.2"/>
                        <path d="M4.5 7L6 8.5L9.5 5" stroke="#83bd81" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={`https://wa.me/905403363873?text=Merhaba,%20${encodeURIComponent(p.title)}%20için%20teklif%20almak%20istiyorum.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
                  style={{ background: '#404e5e', color: 'white' }}
                >
                  Teklif İste
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-10 text-center">
          <p className="text-sm" style={{ color: '#6b7a8d' }}>
            Tüm ürünler <strong>demonte paket</strong> halinde teslim edilir, montaj hizmeti <strong>ayrıca talep edilebilir</strong>.{' '}
            <a
              href="https://wa.me/905403363873"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:underline"
              style={{ color: '#83bd81' }}
            >
              Ölçü gönderin, teklif aynı gün hazır.
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
