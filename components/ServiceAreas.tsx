const turkeyRegions = [
  {
    name: 'Marmara Bölgesi',
    cities: ['İstanbul', 'Kocaeli', 'Bursa', 'Tekirdağ', 'Edirne', 'Balıkesir', 'Çanakkale'],
    note: 'En yoğun hizmet bölgesi. Gebze merkezine yakınlık hız avantajı sağlar.',
    color: '#83bd81',
  },
  {
    name: 'Ege Bölgesi',
    cities: ['İzmir', 'Manisa', 'Aydın', 'Denizli', 'Muğla', 'Kütahya', 'Afyonkarahisar'],
    note: 'Kıyı illerine kadar ulaşım ağı kurulu. Turizm tesisi siparişleri yoğun.',
    color: '#5a9358',
  },
  {
    name: 'Akdeniz Bölgesi',
    cities: ['Antalya', 'Mersin', 'Adana', 'Hatay', 'Isparta', 'Burdur', 'Kahramanmaraş'],
    note: 'Tatil konutu ve otel uygulamalarında yüksek talep gören bölge.',
    color: '#c4962a',
  },
  {
    name: 'İç Anadolu',
    cities: ['Ankara', 'Konya', 'Eskişehir', 'Kayseri', 'Sivas', 'Yozgat', 'Nevşehir'],
    note: 'Başkent dahil tüm şehirlere düzenli kargo güzergâhı aktif.',
    color: '#404e5e',
  },
  {
    name: 'Karadeniz Bölgesi',
    cities: ['Trabzon', 'Samsun', 'Ordu', 'Rize', 'Giresun', 'Zonguldak', 'Kastamonu'],
    note: 'Nemli iklim için önerilen paslanmaz tül seçeneği ön plana çıkıyor.',
    color: '#2563eb',
  },
  {
    name: 'Doğu & Güneydoğu',
    cities: ['Van', 'Erzurum', 'Diyarbakır', 'Şanlıurfa', 'Gaziantep', 'Malatya', 'Batman'],
    note: 'Uzak illere ekspres kargo seçeneği ek ücret ile sunulmaktadır.',
    color: '#7b5ea7',
  },
]

const europeCountries = [
  { flag: '🇩🇪', name: 'Almanya', days: '4–6 gün' },
  { flag: '🇳🇱', name: 'Hollanda', days: '4–6 gün' },
  { flag: '🇧🇪', name: 'Belçika', days: '4–6 gün' },
  { flag: '🇦🇹', name: 'Avusturya', days: '5–7 gün' },
  { flag: '🇫🇷', name: 'Fransa', days: '5–7 gün' },
  { flag: '🇨🇭', name: 'İsviçre', days: '5–7 gün' },
  { flag: '🇬🇧', name: 'İngiltere', days: '6–8 gün' },
  { flag: '🇸🇪', name: 'İsveç', days: '6–9 gün' },
  { flag: '🇩🇰', name: 'Danimarka', days: '6–8 gün' },
  { flag: '🇳🇴', name: 'Norveç', days: '7–10 gün' },
  { flag: '🇮🇹', name: 'İtalya', days: '5–7 gün' },
  { flag: '🇪🇸', name: 'İspanya', days: '6–8 gün' },
  { flag: '🇵🇱', name: 'Polonya', days: '5–7 gün' },
  { flag: '🇨🇿', name: 'Çekya', days: '5–7 gün' },
  { flag: '🇷🇴', name: 'Romanya', days: '4–6 gün' },
  { flag: '🇧🇬', name: 'Bulgaristan', days: '3–5 gün' },
]

export default function ServiceAreas() {
  return (
    <section id="bolgeler" className="section-pad" style={{ background: '#f7f9f7' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-14">
          <span className="accent-line mb-4" />
          <h2 className="font-black text-4xl md:text-5xl leading-tight mb-4" style={{ color: '#404e5e' }}>
            Hizmet Bölgeleri
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: '#5a6b7d' }}>
            <strong>Türkiye'nin 81 ili</strong> ve <strong>Avrupa'nın 32+ ülkesine</strong> kesintisiz teslimat.{' '}
            <a href="/" className="font-semibold hover:underline" style={{ color: '#404e5e' }}>
              Sineklik fiyatları
            </a>{' '}
            bölgeden bağımsız; kargo ücreti sipariş sırasında ayrıca belirtilir.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Turkey */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">🇹🇷</span>
              <div>
                <h3 className="font-bold text-xl" style={{ color: '#404e5e' }}>Türkiye — 81 İl</h3>
                <p className="text-sm" style={{ color: '#6b7a8d' }}>Montajlı veya demonte teslimat seçeneği</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {turkeyRegions.map((r) => (
                <div
                  key={r.name}
                  className="rounded-xl p-4 border"
                  style={{ borderColor: '#e9ecf0', background: '#ffffff' }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ background: r.color }}
                    />
                    <h4 className="font-semibold text-sm" style={{ color: '#404e5e' }}>{r.name}</h4>
                  </div>
                  <p className="text-xs mb-2" style={{ color: '#6b7a8d' }}>{r.note}</p>
                  <div className="flex flex-wrap gap-1">
                    {r.cities.slice(0, 4).map((c) => (
                      <span
                        key={c}
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: '#f7f9f7', color: '#404e5e' }}
                      >
                        {c}
                      </span>
                    ))}
                    {r.cities.length > 4 && (
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{ background: '#edf6ec', color: '#3b6339' }}
                      >
                        +{r.cities.length - 4} il daha
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Turkey market note */}
            <div
              className="mt-5 rounded-xl p-5"
              style={{ background: '#edf6ec', borderLeft: '4px solid #83bd81' }}
            >
              <h4 className="font-bold text-sm mb-2" style={{ color: '#3b6339' }}>
                Türkiye Pazar Bilgisi
              </h4>
              <p className="text-xs leading-relaxed" style={{ color: '#5a6b7d' }}>
                Türkiye'de yılda yaklaşık <strong>4 milyon</strong> konut inşaatı ve yenileme projesi gerçekleşiyor. İçten takmalı sineklik talebi özellikle İstanbul, Ankara ve İzmir'de yılın 12 ayı yüksek seyrediyor. Yazın böcek yoğunluğu, kışın ise ısı yalıtımı odaklı perde talepleri artıyor.
              </p>
            </div>
          </div>

          {/* Europe */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">🇪🇺</span>
              <div>
                <h3 className="font-bold text-xl" style={{ color: '#404e5e' }}>Avrupa — 32+ Ülke</h3>
                <p className="text-sm" style={{ color: '#6b7a8d' }}>4–10 iş günü kapı teslim</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-5">
              {europeCountries.map((c) => (
                <div
                  key={c.name}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 border text-xs"
                  style={{ borderColor: '#e9ecf0', background: '#ffffff' }}
                >
                  <div className="flex items-center gap-2">
                    <span>{c.flag}</span>
                    <span className="font-medium" style={{ color: '#404e5e' }}>{c.name}</span>
                  </div>
                  <span style={{ color: '#83bd81' }}>{c.days}</span>
                </div>
              ))}
            </div>

            {/* Europe market note */}
            <div
              className="rounded-xl p-5"
              style={{ background: '#f0f4f8', borderLeft: '4px solid #404e5e' }}
            >
              <h4 className="font-bold text-sm mb-2" style={{ color: '#404e5e' }}>
                Avrupa'da Diaspora Pazarı
              </h4>
              <p className="text-xs leading-relaxed" style={{ color: '#5a6b7d' }}>
                Almanya'da <strong>3 milyon+</strong>, Hollanda'da <strong>400 bin+</strong>, Fransa ve Belçika'da yüz binlerce Türk vatandaşı bulunuyor. Avrupa kargo depolarına değil, <em>doğrudan adrese</em> teslimat yapılıyor. Gümrük ve belge işlemleri firmamızca yürütülür; alıcı yalnızca paketi teslim alır.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
