const reviews = [
  {
    name: 'Mehmet A.',
    city: 'İstanbul',
    rating: 5,
    text: 'Ölçü gönderdim, aynı gün teklif geldi. Üç gün sonra kapıda. Profil pencereme tam oturdu, milimetresine kadar doğru. İkinci kattaki bütün pencerelere sipariş verdim.',
  },
  {
    name: 'Selin K.',
    city: 'Köln, Almanya',
    rating: 5,
    text: 'Türkiye\'den Almanya\'ya sipariş vereceğimi düşünmezdim. Yedi iş gününde geldi, hasarsız paketlendi. Alüminyum kalitesi buradaki ürünlerin çok üzerinde.',
  },
  {
    name: 'Hasan D.',
    city: 'Ankara',
    rating: 5,
    text: 'Plise sineklik taktırdım balkon kapısına. Yay mekanizması çok güçlü, kapı kapandığında otomatik geriliyor. Beklediğimden çok daha iyi çalışıyor.',
  },
  {
    name: 'Fatma Ö.',
    city: 'İzmir',
    rating: 5,
    text: 'Honeycomb perde siparişim için tereddüt ettim ama sormaktan çekinmedim. Whatsapp\'tan anlık cevap aldım. Ürün tam açıkladıkları gibi, hiç abartı yok.',
  },
  {
    name: 'Emre T.',
    city: 'Bursa',
    rating: 5,
    text: 'Fabrikası Gebze\'de. Biz Bursa\'dan sipariş verdik, montaj için ekip geldi. İki saatte on iki pencere bitti. Fiyat kalite dengesi gerçekten bu sektörde nadir.',
  },
  {
    name: 'Müge B.',
    city: 'Rotterdam, Hollanda',
    rating: 5,
    text: 'Zip perde sistemini teras için aldık. Rüzgara karşı gerçekten kilitli duruyor. Hiç boşluk yok. Böcek sorunu tamamen bitti, yaz ayları artık çok daha keyifli.',
  },
]

const guarantees = [
  { icon: '🏭', label: 'Türkiye\'de Üretildi', desc: 'Gebze fabrikasında imal edildi' },
  { icon: '📦', label: 'Güvenli Paketleme', desc: 'Hasarsız teslimat garantili' },
  { icon: '🔧', label: '3 Yıl Garanti', desc: 'Profil ve mekanizmada' },
  { icon: '🌍', label: '32+ Ülkeye Teslimat', desc: 'Avrupa dahil kapıya kadar' },
  { icon: '⚡', label: 'Aynı Gün Teklif', desc: 'İş saatleri içinde yanıt' },
  { icon: '👷', label: 'Montaj Hizmeti', desc: 'Ekip kapınıza gelir' },
]

export default function TrustProofs() {
  return (
    <section className="section-pad" style={{ background: '#ffffff' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="accent-line mx-auto mb-4" />
          <h2 className="font-black text-4xl md:text-5xl leading-tight mb-4" style={{ color: '#404e5e' }}>
            Müşteri Geri Bildirimleri
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: '#5a6b7d' }}>
            Türkiye'nin dört yanından ve Avrupa'nın farklı ülkelerinden gerçek müşteri deneyimleri.
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 border flex flex-col"
              style={{ borderColor: '#e9ecf0', background: '#f7f9f7' }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-3" aria-label={`${r.rating} yıldız`}>
                {Array.from({ length: r.rating }).map((_, j) => (
                  <svg key={j} width="16" height="16" viewBox="0 0 16 16" fill="#83bd81" aria-hidden="true">
                    <path d="M8 1l1.854 3.756L14 5.584l-3 2.923.708 4.127L8 10.567l-3.708 2.067L5 8.507 2 5.584l4.146-.828L8 1z"/>
                  </svg>
                ))}
              </div>
              <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: '#404e5e' }}>
                &#34;{r.text}&#34;
              </p>
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: '#83bd81' }}
                >
                  {r.name[0]}
                </div>
                <div>
                  <div className="text-xs font-semibold" style={{ color: '#404e5e' }}>{r.name}</div>
                  <div className="text-xs" style={{ color: '#6b7a8d' }}>{r.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantees */}
        <div
          className="rounded-3xl p-8 md:p-12"
          style={{ background: 'linear-gradient(135deg, #404e5e 0%, #2d3847 100%)' }}
        >
          <h3 className="font-bold text-2xl text-white text-center mb-8">
            Neden Fenetre Systems?
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {guarantees.map((g) => (
              <div key={g.label} className="text-center">
                <div className="text-3xl mb-2">{g.icon}</div>
                <div className="text-xs font-bold text-white mb-1">{g.label}</div>
                <div className="text-xs opacity-60 text-white">{g.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
