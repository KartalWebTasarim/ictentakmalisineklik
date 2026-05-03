const stats = [
  { value: '10+', label: 'Yıllık Sektör Deneyimi', desc: 'Alüminyum profil ve perde sistemlerinde birikimli uzmanlık' },
  { value: '50.000+', label: 'Tamamlanan Uygulama', desc: 'Konut, ofis, otel ve ticari alanlarda montaj edildi' },
  { value: '81', label: 'Türkiye\'de Aktif İl', desc: 'Hiçbir il depo noktası veya teknik destek erişiminin dışında değil' },
  { value: '32+', label: 'Avrupa\'da Hizmet Ülkesi', desc: 'AB üyesi ülkeler dahil kapıya teslim lojistik ağı' },
]

const expertise = [
  {
    title: 'Alüminyum İşleme',
    desc: 'Profil kesim açısı ±0,1 mm toleransla ayarlanır. Köşe birleştirme kalıplarımız özel üretimdir; seri üretimde bile her birleştirme aynı sıkılığı korur.',
    icon: '⚙️',
  },
  {
    title: 'Tül Germe Teknolojisi',
    desc: 'Fiberglas tül manuel değil makina gerimi ile çerçeveye bağlanır. Yüzey gerilmesi her santimde eşit dağılır; sarkma ya da bölgesel gevşeme görülmez.',
    icon: '🔧',
  },
  {
    title: 'Renk & Kaplama',
    desc: 'Standart RAL renk skalasının yanı sıra özel toz boya kaplama yapılır. 60 µm kaplama kalınlığı tuz sisi testinde 500 saati aşan direnç gösterir.',
    icon: '🎨',
  },
  {
    title: 'Lojistik & Paketleme',
    desc: 'Profil uzunluklarına göre özel tasarlanmış karton kanallar kullanılır. Kargo sürecinde şişme köpük tamponlar profilin köşelerini korur.',
    icon: '📦',
  },
]

export default function Experience() {
  return (
    <section className="section-pad" style={{ background: '#f7f9f7' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="accent-line mx-auto mb-4" />
          <h2 className="font-black text-4xl md:text-5xl leading-tight mb-4" style={{ color: '#404e5e' }}>
            Deneyim &amp; Uzmanlık
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: '#5a6b7d' }}>
            On yılı aşkın üretim pratiği, <strong>50 bin üzerinde montaj</strong> ve sürekli güncellenen teknik bilgi.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-6 text-center"
              style={{ background: '#ffffff', boxShadow: '0 2px 20px rgba(64,78,94,0.06)' }}
            >
              <div className="font-black text-4xl md:text-5xl mb-2" style={{ color: '#83bd81' }}>
                {s.value}
              </div>
              <div className="font-semibold text-sm mb-2" style={{ color: '#404e5e' }}>{s.label}</div>
              <div className="text-xs leading-relaxed" style={{ color: '#6b7a8d' }}>{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Expertise grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {expertise.map((e) => (
            <div
              key={e.title}
              className="rounded-2xl p-6 border hover:border-[#83bd81] transition-all group"
              style={{ borderColor: '#e9ecf0', background: '#ffffff' }}
            >
              <div className="text-3xl mb-4">{e.icon}</div>
              <h3 className="font-bold text-sm mb-2" style={{ color: '#404e5e' }}>{e.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#5a6b7d' }}>{e.desc}</p>
            </div>
          ))}
        </div>

        {/* Quality table */}
        <div className="rounded-2xl overflow-hidden border" style={{ borderColor: '#e9ecf0' }}>
          <div className="px-6 py-4 border-b" style={{ background: '#404e5e', borderColor: '#404e5e' }}>
            <h3 className="font-bold text-white text-lg">Teknik Üretim Standartları</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table" aria-label="Teknik Üretim Standartları">
              <thead>
                <tr>
                  <th>Parametre</th>
                  <th>Fenetre Systems</th>
                  <th>Sektör Ortalaması</th>
                  <th>Avantaj</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Profil kesim toleransı</strong></td>
                  <td>±0,1 mm</td>
                  <td>±0,5–1,0 mm</td>
                  <td style={{ color: '#3b6339' }}>5× daha hassas</td>
                </tr>
                <tr>
                  <td><strong>Toz boya kalınlığı</strong></td>
                  <td>60 µm</td>
                  <td>40–50 µm</td>
                  <td style={{ color: '#3b6339' }}>%20 daha kalın kaplama</td>
                </tr>
                <tr>
                  <td><strong>Tuz sisi testi</strong></td>
                  <td>500+ saat</td>
                  <td>250–350 saat</td>
                  <td style={{ color: '#3b6339' }}>2× dayanım</td>
                </tr>
                <tr>
                  <td><strong>Tül germe yöntemi</strong></td>
                  <td>Makine gerimi</td>
                  <td>Manuel</td>
                  <td style={{ color: '#3b6339' }}>Eşit yüzey gerilmesi</td>
                </tr>
                <tr>
                  <td><strong>Köşe birleştirme</strong></td>
                  <td>Özel kalıp</td>
                  <td>Standart köşebent</td>
                  <td style={{ color: '#3b6339' }}>Gevşeme yaşanmaz</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom content */}
        <div className="mt-10 grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-bold text-xl mb-3" style={{ color: '#404e5e' }}>
              <a href="/" className="hover:underline" style={{ color: '#404e5e' }}>
                Pencere sinekliği
              </a>{' '}
              seçiminde gerçekten ne fark yaratır?
            </h3>
            <p className="text-sm leading-relaxed mb-3" style={{ color: '#5a6b7d' }}>
              Profil kalınlığı, yüzey kaplaması ve köşe birleştirme — bu üç etken ürünün ömrünü belirler. Sadece ilk kuruluş değil, 5–8 yıl sonraki durum önemlidir.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: '#5a6b7d' }}>
              Fabrikamız yalnızca kendi ürünlerini üretir; farklı markalara fason iş yapılmaz. Bu tercih, kalite kontrolünü bütünüyle elimizde tutar.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-3" style={{ color: '#404e5e' }}>
              Ar-Ge ve Yenilik
            </h3>
            <ul className="check-list text-sm" style={{ color: '#5a6b7d' }}>
              <li>Klips geometrisi kasaya tam oturması için her yıl gözden geçirilir</li>
              <li>Yeni tül malzemeleri mevsimsel böcek testlerine tabi tutulur</li>
              <li>Avrupa pazarı için farklı pencere standartlarına uyum geliştirildi</li>
              <li>Plise mekanizması yay kuvveti 2023 yılında yeniden optimize edildi</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
