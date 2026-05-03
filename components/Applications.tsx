const areas = [
  {
    title: 'Konut & Daire',
    tag: 'En Yoğun Talep',
    tagColor: '#83bd81',
    bg: 'linear-gradient(145deg, #d4eccc, #b8ddb5)',
    desc: 'Apartman dairelerinde en yaygın tercih edilen sistem içten takmalı sabit sineklik ya da plise modeldir. Kasanın iç yüzeyine tutunan profil, panjur düzenini bozmaz. Çocuklu aileler için ek güvenlik sağlar.',
    uses: ['Oturma odası pencereleri', 'Yatak odası kasa iç yüzeyi', 'Mutfak havalandırma pencereleri', 'Balkon kapısı plise uygulaması'],
  },
  {
    title: 'Ofis & İş Yeri',
    tag: 'Kurumsal Çözüm',
    tagColor: '#404e5e',
    bg: 'linear-gradient(145deg, #c8d0da, #a0b0c0)',
    desc: 'Açık ofis planlarında jaluzi ve düet perdeler hem ışık kontrolü hem de gizlilik sağlar. İçten takmalı sineklik ise yaz boyunca pencerelerin açık tutulmasına olanak tanır; klima maliyeti düşer.',
    uses: ['Cam cepheli ofis binaları', 'Çağrı merkezi perdeleme', 'Toplantı odası jaluzi', 'Depo ve fabrika havalandırması'],
  },
  {
    title: 'Otel & Konaklama',
    tag: 'Misafir Konforu',
    tagColor: '#c4962a',
    bg: 'linear-gradient(145deg, #f0e4b8, #e0d0a0)',
    desc: 'Oda sessizliği ve görsel estetik, konaklama sektörünün iki temel beklentisidir. Honeycomb perde ses yalıtımına katkı sağlarken zip perde teras ve balkon alanlarını mevsimden bağımsız kullanılır hâle getirir.',
    uses: ['Otel odası balkon sinekliği', 'Teras restoran zip perde', 'Spa alanı honeycomb perde', 'Resepsiyon cam bölme perdesi'],
  },
  {
    title: 'Hastane & Sağlık',
    tag: 'Hijyen Öncelikli',
    tagColor: '#2563eb',
    bg: 'linear-gradient(145deg, #c8d8f0, #b0c8e8)',
    desc: 'Steril ortamlarda böcek geçirgenliği sıfır toleransa tabidir. Paslanmaz çelik tüllü sineklikler dezenfektanlara dayanıklıdır; yüzeyde bakteri birikimini minimize eden kaplama seçeneği mevcuttur.',
    uses: ['Hasta odası sineklik', 'Ameliyathane iklimlendirme', 'Bekleme salonu perdesi', 'Klinik havalandırma koruması'],
  },
  {
    title: 'Okul & Eğitim',
    tag: 'Dayanıklı Kullanım',
    tagColor: '#7b5ea7',
    bg: 'linear-gradient(145deg, #d8c8f0, #c0b0e0)',
    desc: 'Çocukların yoğun kullandığı mekânlarda profil rijitliği ve köşe sağlamlığı kritiktir. İçten takmalı sistemin klips bağlantısı çocuk baskısına karşı kasa içinde sabit kalır; ani çekme ya da itme deformasyona yol açmaz.',
    uses: ['Derslik pencereleri', 'Okul kantini perdesi', 'Spor salonu havalandırması', 'Yurt odası sinekliği'],
  },
  {
    title: 'Villa & Müstakil Konut',
    tag: 'Premium Uygulama',
    tagColor: '#5a9358',
    bg: 'linear-gradient(145deg, #c0e0bc, #a8d4a4)',
    desc: 'Bahçeye açılan geniş sürgülü kapılarda zip perde en tercih edilen çözümdür. Teras ile salon arasındaki sınır ortadan kalkar; böcek girişi sıfırlanır. Mimari bütünlük bozulmaz.',
    uses: ['Geniş terasta zip perde sistemi', 'Bahçe kapısı plise sineklik', 'Yüzme havuzu kenarı perde', 'Çatı katı pencere sinekliği'],
  },
]

export default function Applications() {
  return (
    <section className="section-pad" style={{ background: '#f7f9f7' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-14">
          <span className="accent-line mb-4" />
          <h2 className="font-black text-4xl md:text-5xl leading-tight mb-4" style={{ color: '#404e5e' }}>
            Uygulama Alanları
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: '#5a6b7d' }}>
            Konuttan hastaneye, villayla okula farklı kullanım senaryolarında çözümlerimiz adapt olur.{' '}
            <a href="/" className="font-semibold hover:underline" style={{ color: '#404e5e' }}>
              Plise sineklik
            </a>{' '}
            ile zip perde arasındaki seçim, tam olarak kullanım alanına göre yapılır.
          </p>
        </div>

        {/* Areas grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((a) => (
            <article
              key={a.title}
              className="rounded-2xl overflow-hidden border product-card"
              style={{ borderColor: '#e9ecf0', background: '#ffffff' }}
            >
              {/* Visual header */}
              <div
                className="h-28 relative flex items-end p-5"
                style={{ background: a.bg }}
              >
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full text-white shadow"
                  style={{ background: a.tagColor }}
                >
                  {a.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-bold text-lg mb-2" style={{ color: '#404e5e' }}>{a.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: '#5a6b7d' }}>{a.desc}</p>

                <ul className="space-y-1.5">
                  {a.uses.map((u, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs" style={{ color: '#404e5e' }}>
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: a.tagColor }}
                      />
                      {u}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
