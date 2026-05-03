export default function MaterialQuality() {
  return (
    <section className="section-pad" style={{ background: '#ffffff' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-14">
          <span className="accent-line mb-4" />
          <h2 className="font-black text-4xl md:text-5xl leading-tight mb-4" style={{ color: '#404e5e' }}>
            Malzeme Kalitesi
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: '#5a6b7d' }}>
            <a href="/" className="font-semibold hover:underline" style={{ color: '#404e5e' }}>
              Panjur sinekliği
            </a>{' '}
            ile içten takmalı sistemler arasındaki farkı yalnızca montaj yöntemi değil, malzeme kalitesi de belirler. İşte kullandığımız bileşenlerin teknik detayları.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-14">

          {/* Aluminum Profiles */}
          <div>
            <h3 className="font-bold text-2xl mb-4" style={{ color: '#404e5e' }}>
              Alüminyum Profiller
            </h3>
            <p className="text-sm leading-relaxed mb-4" style={{ color: '#5a6b7d' }}>
              Profil hammaddesi EN 6060 serisi alüminyum alaşımından üretilir. Bu sınıf, mimari uygulamalar için standartlaştırılmıştır. Ekstrüzyon sırasında et kalınlığı düzenli kontrol edilir; ince kesit kasaya tam oturur.
            </p>
            <p className="text-sm leading-relaxed mb-5" style={{ color: '#5a6b7d' }}>
              Toz boya kaplama, 180–200°C fırında polimerize edilir. Kaplama tabakası <strong>minimum 60 mikron</strong> kalınlıkta uygulanır. Renk skalası RAL standardında; özel renkler de 5–7 iş günü ek sürede üretilir.
            </p>
            <ul className="check-list text-sm mb-5" style={{ color: '#404e5e' }}>
              <li>EN 6060 alüminyum alaşımı</li>
              <li>18 mm kasada 1,2 mm et kalınlığı</li>
              <li>27 mm kasada 1,4 mm et kalınlığı</li>
              <li>Poliester toz boya ≥ 60 µm</li>
              <li>Köşe birleştirmede özel kalıp</li>
              <li>Klipste paslanmaz çelik yay</li>
            </ul>

            {/* Profile comparison table */}
            <div className="rounded-xl overflow-hidden border" style={{ borderColor: '#e9ecf0' }}>
              <table className="data-table" aria-label="Profil Karşılaştırma">
                <thead>
                  <tr>
                    <th>Profil Tipi</th>
                    <th>Kasa Genişliği</th>
                    <th>Et Kalınlığı</th>
                    <th>Kullanım</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>İnce Profil</strong></td>
                    <td>18 mm</td>
                    <td>1,2 mm</td>
                    <td>Dar kasa, minimum görünüm</td>
                  </tr>
                  <tr>
                    <td><strong>Standart Profil</strong></td>
                    <td>22 mm</td>
                    <td>1,3 mm</td>
                    <td>Çoğu konut penceresi</td>
                  </tr>
                  <tr>
                    <td><strong>Geniş Profil</strong></td>
                    <td>27 mm</td>
                    <td>1,4 mm</td>
                    <td>Geniş kasa, yüksek rijitlik</td>
                  </tr>
                  <tr>
                    <td><strong>Plise Profil</strong></td>
                    <td>20 mm PVC</td>
                    <td>1,8 mm</td>
                    <td>Katlanabilir mekanizma</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Mesh Types */}
          <div>
            <h3 className="font-bold text-2xl mb-4" style={{ color: '#404e5e' }}>
              Tül Malzemeleri
            </h3>
            <p className="text-sm leading-relaxed mb-4" style={{ color: '#5a6b7d' }}>
              Tül seçimi, kullanım alanına ve iklim koşullarına göre yapılmalıdır. Fiberglas tül hafifliği ve renk stabilitesiyle öne çıkar. Paslanmaz çelik tül ise nemli veya yüksek dezenfektan kullanılan ortamlar için tercih edilir.
            </p>
            <p className="text-sm leading-relaxed mb-5" style={{ color: '#5a6b7d' }}>
              <em>Polyester tül</em> günlük ev kullanımında en yaygın seçenektir; hem maliyet hem de dayanım dengesi açısından orta vadeli beklentileri karşılar.
            </p>

            {/* Mesh comparison table */}
            <div className="rounded-xl overflow-hidden border mb-5" style={{ borderColor: '#e9ecf0' }}>
              <table className="data-table" aria-label="Tül Malzeme Karşılaştırması">
                <thead>
                  <tr>
                    <th>Tül Tipi</th>
                    <th>Ağırlık</th>
                    <th>Avantaj</th>
                    <th>Önerilen</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Fiberglas</strong></td>
                    <td>~120 g/m²</td>
                    <td>Hafif, renk sabit</td>
                    <td>Standart konut</td>
                  </tr>
                  <tr>
                    <td><strong>Polyester</strong></td>
                    <td>~95 g/m²</td>
                    <td>Elastik, ekonomik</td>
                    <td>Kiralık konut</td>
                  </tr>
                  <tr>
                    <td><strong>Paslanmaz Çelik</strong></td>
                    <td>~650 g/m²</td>
                    <td>Maksimum dayanım</td>
                    <td>Hastane, sanayi</td>
                  </tr>
                  <tr>
                    <td><strong>Solar Tül</strong></td>
                    <td>~180 g/m²</td>
                    <td>UV filtre + sineklik</td>
                    <td>Güney cephe</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ul className="check-list text-sm" style={{ color: '#404e5e' }}>
              <li>18×16 mesh göz sıklığı standart</li>
              <li>Sinek ve sivrisinek geçişini engeller</li>
              <li>Hava akışı %80 oranında korunur</li>
              <li>UV dayanım testi uygulanmış malzeme</li>
            </ul>
          </div>
        </div>

        {/* Full quality section */}
        <div className="rounded-2xl overflow-hidden border" style={{ borderColor: '#e9ecf0' }}>
          <div className="px-6 py-4" style={{ background: '#f7f9f7', borderBottom: '1px solid #e9ecf0' }}>
            <h3 className="font-bold text-lg" style={{ color: '#404e5e' }}>
              Kalite Kontrol Süreçleri
            </h3>
          </div>
          <div className="p-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  step: '1',
                  title: 'Hammadde Girişi',
                  desc: 'Gelen alüminyum profiller sertlik ve boyut ölçümüne tabi tutulur. Tolerans dışı profil üretime alınmaz.',
                },
                {
                  step: '2',
                  title: 'Kesim Kontrolü',
                  desc: 'Her üretim partisinde 10 adet kesim dijital kumpasla ölçülür. Tolerans ±0,1 mm\'yi aşarsa CNC kalibrasyonu yapılır.',
                },
                {
                  step: '3',
                  title: 'Tül Gergisi',
                  desc: 'Makina gerimi homojen gerilim sağlar. Bitmiş ürün elle çekme testiyle kontrol edilir; sarkma gözlemlenmez.',
                },
                {
                  step: '4',
                  title: 'Köşe Testi',
                  desc: '90° açı doğruluğu köşe mastarıyla ölçülür. 0,5°\'yi aşan sapma yeniden birleştirme talimatı verir.',
                },
                {
                  step: '5',
                  title: 'Kaplama Kalınlığı',
                  desc: 'Kuru film kalınlığı manyetik ölçüm aletiyle kontrol edilir. Minimum 60 µm altındaki parçalar tekrar fırına alınır.',
                },
                {
                  step: '6',
                  title: 'Son Kontrol',
                  desc: 'Paketlemeden önce her ürün yüzey, renk ve mekanizma açısından görsel incelemeden geçer.',
                },
              ].map((q) => (
                <div key={q.step} className="flex gap-4">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5"
                    style={{ background: '#83bd81' }}
                  >
                    {q.step}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-1" style={{ color: '#404e5e' }}>{q.title}</h4>
                    <p className="text-xs leading-relaxed" style={{ color: '#5a6b7d' }}>{q.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
