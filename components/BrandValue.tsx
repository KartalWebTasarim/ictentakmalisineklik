const values = [
  {
    num: '01',
    title: 'Gebze\'den Dünyaya Üretim',
    body: 'Kocaeli Gebze\'deki fabrikamızda tüm profil kesim, bükme ve montaj hazırlığı tek çatı altında yapılır. Dışarıya taşeron verilmez. Her ürün, aynı kalite zincirinden geçer.',
  },
  {
    num: '02',
    title: 'Demonte Profesyonel Paketleme',
    body: 'Fenetre Systems ürünleri özel köpük dolgu ve karton kanallarla paketlenir. Kargo sürecinde profil çizilmez, tül deforme olmaz. Kutu açıldığında her parça yerli yerinde durur.',
  },
  {
    num: '03',
    title: 'Türkiye\'nin 81 İline Teslimat',
    body: '<a href="/" class="font-semibold hover:underline" style="color:#404e5e">Sineklik firmaları</a> arasında nadir görülen bir hizmet genişliğiyle Van\'dan Edirne\'ye, Rize\'den Antalya\'ya her adrese sipariş ulaşır. Montaj talebi varsa ekip devreye girer.',
  },
  {
    num: '04',
    title: 'Avrupa\'ya 4–10 Gün',
    body: 'Almanya\'dan İsveç\'e, Fransa\'dan Avusturya\'ya 32\'den fazla ülkeye kapı teslim hizmet verilir. Kargo takip numarası anlık paylaşılır. Gümrük işlemleri firmamızca yürütülür.',
  },
  {
    num: '05',
    title: 'Bayilik & Toptancı Ağı',
    body: 'Türkiye genelinde bölge bayileri ve Avrupa\'da yetkili distribütörler aracılığıyla hizmet ağını genişletiyoruz. Bayilik başvurusu yalnızca WhatsApp üzerinden yapılır; ilk görüşme aynı gün gerçekleşir.',
  },
  {
    num: '06',
    title: 'Garanti & Satış Sonrası',
    body: 'Profil ve mekanizmalarda 3 yıl, tül malzemesinde 2 yıl imalat garantisi sunulur. Arıza bildiriminde yedek parça veya teknik destek 48 saat içinde devreye alınır.',
  },
]

export default function BrandValue() {
  return (
    <section id="marka" className="section-pad" style={{ background: '#ffffff' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left: sticky header */}
          <div className="lg:sticky lg:top-28">
            <span className="accent-line mb-4" />
            <h2 className="font-black text-4xl md:text-5xl leading-tight mb-6" style={{ color: '#404e5e' }}>
              Marka Değerimiz
            </h2>
            <p className="text-lg leading-relaxed mb-6" style={{ color: '#5a6b7d' }}>
              <strong>Fenetre Systems</strong>, yalnızca ürün satan değil; ölçüden montaja, paketlemeden satış sonrasına kadar tam süreç yöneten bir üretici firmadır.
            </p>
            <p className="text-base leading-relaxed mb-6" style={{ color: '#5a6b7d' }}>
              Sektörde yıllar içinde öğrenilen en kritik gerçek şudur: Kaliteli profil tek başına yeterli değildir. Doğru ölçü, doğru paket ve zamanında teslimat aynı ölçüde belirleyicidir.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: '#5a6b7d' }}>
              Bu nedenle üretim sürecinin hiçbir aşaması dış kaynaklı değildir.{' '}
              <a href="/" className="font-semibold hover:underline" style={{ color: '#404e5e' }}>
                Alüminyum sineklik
              </a>{' '}
              profilinden zip perde kumaşına kadar her malzeme seçimi bizzat mühendislik ekibince yapılır.
            </p>

            {/* Brand pillars */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Üretim', value: 'Gebze, TR' },
                { label: 'Teslimat', value: '81 İl + Avrupa' },
                { label: 'Profil', value: 'Alüminyum' },
                { label: 'Tül', value: 'Fiberglas / PES' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl p-4"
                  style={{ background: '#f7f9f7', borderLeft: '3px solid #83bd81' }}
                >
                  <div className="text-xs font-medium mb-0.5" style={{ color: '#6b7a8d' }}>{item.label}</div>
                  <div className="font-bold text-sm" style={{ color: '#404e5e' }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: value items */}
          <div className="space-y-6">
            {values.map((v) => (
              <div
                key={v.num}
                className="rounded-2xl p-6 border hover:border-[#83bd81] transition-colors"
                style={{ borderColor: '#e9ecf0' }}
              >
                <div className="flex items-start gap-4">
                  <span
                    className="text-4xl font-black leading-none flex-shrink-0 -mt-1"
                    style={{ color: '#e9ecf0' }}
                  >
                    {v.num}
                  </span>
                  <div>
                    <h3 className="font-bold text-base mb-2" style={{ color: '#404e5e' }}>
                      {v.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: '#5a6b7d' }}
                      dangerouslySetInnerHTML={{ __html: v.body }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
