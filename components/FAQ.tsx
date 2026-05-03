'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'İçten takmalı sineklik ne anlama gelir?',
    a: `İçten takmalı sineklik, pencere kasasının dış yüzeyine değil <strong>iç yüzeyine montaj edilen</strong> sistemdir. Alüminyum çerçeve, cam iç kenarına dayanacak şekilde klips veya mıknatıslı bağlantıyla kasaya tutturulur. Bu yöntem sayesinde dışarıdan bakıldığında profil neredeyse görünmez kalır; panjur veya dış dekorasyon etkilenmez.

Montaj için kasa iç yüzeyinde <u>en az 12–15 mm düz alan</u> yeterlidir. PVC, alüminyum ve ahşap çerçeveli her pencereye uygulanabilir.`,
  },
  {
    q: 'İçten takmalı sineklik hangi pencere tiplerine uyar?',
    a: `Tek kanatlı, çift kanatlı, sürgülü, kaldırmalı ve sabit pencerelerin tamamına uygulanabilir. Kasanın malzemesi — PVC, alüminyum ya da ahşap — belirleyici değildir; kasa iç yüzeyinin <strong>düz ve minimum 12 mm genişliğinde</strong> olması yeterlidir.

Alüminyum doğrama sistemleri bu açıdan en ideal pencere türüdür. Bazı eski ahşap pencerelerde kasa profili dar gelebilir; bu durumda profil montaj aparatı kullanılarak çözüm üretilebilir.`,
  },
  {
    q: 'Sineklik kaç yıl dayanır?',
    a: `Fenetre Systems ürünlerinde alüminyum profil ömrü <strong>15–20 yıl</strong> olarak öngörülmektedir. Tül malzemesinin ömrü kullanım yoğunluğuna göre 5–10 yıl arasında değişir. Paslanmaz çelik tül seçeneğinde bu süre uzamaktadır.

Profil ve mekanizmalarda <u>3 yıl</u>, tül malzemesinde ise 2 yıl imalat garantisi sunulmaktadır. Garanti kapsamı normal kullanımdan kaynaklanan arızaları içerir; fiziksel hasar veya hatalı montaj kapsam dışıdır.`,
  },
  {
    q: 'Plise sineklik ile sabit sineklik arasındaki fark nedir?',
    a: `Sabit sineklik, çerçevesi söküldüğünde pencerenin tamamını açmaya olanak tanır; körüklü hareket mekanizması bulunmaz. <em>Plise sineklik</em> ise yay destekli körüklü mekanizma sayesinde kenara katlanır. Pencere tam açıklıkta kullanılabilirken sineklik devrede kalır.

Sık açılıp kapanan balkon ve teraslarda plise model daha pratiktir. Çok az açılan sabit pencerelerde ise standart model hem daha ekonomik hem de uzun ömürlüdür.`,
  },
  {
    q: 'Sinekliği kendiniz monte edebilir misiniz?',
    a: `Demonte teslimatta ürünler, montaj kılavuzu ve video bağlantısıyla birlikte gönderilir. Klips bağlantılı modellerde herhangi bir alet gerekmez; çerçeve kasaya elle bastırılarak yerleştirilir.

Ancak <strong>montaj hizmetini tercih etmek</strong> hem zaman hem de doğru ölçü garantisi açısından avantajlıdır. Özellikle büyük formatlı pencerelerde veya çok sayıda pencere varsa ekip desteği önerilir.`,
  },
  {
    q: 'Avrupa\'ya sipariş nasıl verilir?',
    a: `WhatsApp veya e-posta üzerinden ölçü ve renk bilgisi iletilir. Teklif aynı iş günü hazırlanır. Ödeme sonrası üretim başlar; paket <strong>4–10 iş günü</strong> içinde kapınıza ulaşır.

Gümrük işlemleri ve gerekli belgeler firmamızca hazırlanır. Alıcı yalnızca paketi teslim alır. Almanya, Hollanda, Belçika, Fransa, Avusturya, İsviçre başta olmak üzere <u>32'den fazla Avrupa ülkesine</u> düzenli teslimat yapılmaktadır.`,
  },
  {
    q: 'Sineklik temizliği nasıl yapılır?',
    a: `Fiberglas ve polyester tüller <strong>ıslak bezle yüzey silme</strong> yöntemiyle temizlenir. Deterjan gerektirmez; hafif sabunlu su yeterlidir. Yılda bir profil sökülerek banyo ya da dış ortamda ılık suyla yıkanabilir.

Paslanmaz çelik tüller ise klorlu temizleyicilere dayanıklıdır; hastane ve mutfak gibi yoğun dezenfeksiyon yapılan mekânlarda tercih edilmesi bu nedenle mantıklıdır. Profil üzerindeki toz boya kaplama sert kimyasallara karşı hassas olduğundan aşındırıcı ürünler kullanılmamalıdır.`,
  },
  {
    q: 'Bayilik başvurusu nasıl yapılır?',
    a: `Bayilik başvurusu için WhatsApp hattımıza (<strong>+90 540 336 3873</strong>) mesaj atmanız yeterlidir. Uzun başvuru formları veya bekleme süreci bulunmamaktadır. Bölgeniz müsaitse görüşme aynı gün gerçekleşir.

Avrupa'da distribütörlük başvuruları da aynı hat üzerinden kabul edilmektedir. Distribütörlük anlaşmasında minimum sipariş miktarı, lojistik koşullar ve satış bölgesi belirlenır.`,
  },
  {
    q: 'Sineklik fiyatı nasıl hesaplanır?',
    a: `Fiyat, ölçüye özel metre kare üzerinden hesaplanır. Profil türü, tül cinsi ve renk seçimi belirleyici etkenlerdir. Standart beyaz fiberglas kombinasyon en ekonomik seçenektir; paslanmaz tül veya özel renk ek maliyet doğurur.

Net fiyat için ölçü gönderin. Teklif aynı iş günü hazırlanır; <u>yaklaşık değil, kesin rakam</u> verilir. Montaj dahil fiyat istenirse bölgeye göre hesaplanarak eklenir.`,
  },
  {
    q: 'Renk seçenekleri nelerdir?',
    a: `Standart renk skalası; <strong>beyaz (RAL 9016), saten beyaz (RAL 9010), kahverengi (RAL 8014), antrasit (RAL 7016) ve siyah (RAL 9005)</strong> içerir. Bu renkler stoktan hızla çıkar.

Özel RAL rengi veya ahşap desenli kaplama talebi karşılanabilir; üretim süresi 5–7 iş günü ek zaman alır. Pencere kasasının rengiyle bire bir eşleşme isteniyorsa profil renk kartı fotoğrafla paylaşılmalıdır.`,
  },
  {
    q: 'Büyük boyutlu pencerelere sineklik yapılabilir mi?',
    a: `Standart pencere boyutlarının ötesinde, özellikle endüstriyel ya da mimari cam cepheli yapılarda büyük format sineklik üretimi yapılabilir. <strong>3 m × 2 m</strong>'ye kadar tek parça profil kesilebilir; bu sınırın ötesinde birleştirmeli üretim uygulanır.

Büyük formatlarda profil et kalınlığı arttırılır; ek köşe destekleri kullanılır. Bunlar, birleştirme noktasının görünürlüğünü minimum düzeyde tutar.`,
  },
  {
    q: 'İçten takmalı sineklik ile dıştan takmalı sineklik karşılaştırması nasıldır?',
    a: `Dıştan takmalı sineklik pencere kasasının dış yüzeyine vidayla sabitlenir; dış görünümü etkiler ve panjurla çakışabilir. <em>İçten takmalı sineklik</em> ise klips sistemiyle çerçeve iç yüzeyine yaslanır; ne panjur düzenini bozar ne de dışarıdan görünür.

Temizlik açısından içten model daha kolaydır; yağmur ve toz birikimi olmaz. <strong>Estetik ve pratiklik dengesi</strong> bakımından içten takmalı tercih farkı buradan kaynaklanır.`,
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: f.a.replace(/<[^>]+>/g, ''),
    },
  })),
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="sss" className="section-pad" style={{ background: '#f7f9f7' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="accent-line mx-auto mb-4" />
          <h2 className="font-black text-4xl md:text-5xl leading-tight mb-4" style={{ color: '#404e5e' }}>
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: '#5a6b7d' }}>
            <a href="/" className="font-semibold hover:underline" style={{ color: '#404e5e' }}>
              İçten takmalı sineklik
            </a>{' '}
            hakkında merak edilen her sorunun yanıtı burada. Bulamadığınız soruyu WhatsApp'tan iletebilirsiniz.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="rounded-2xl overflow-hidden border" style={{ borderColor: '#e9ecf0', background: '#ffffff' }}>
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <button
                className="faq-button px-6"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
              >
                <span className="text-left text-sm md:text-base">{faq.q}</span>
                <span
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-transform"
                  style={{
                    background: open === i ? '#83bd81' : '#f7f9f7',
                    transform: open === i ? 'rotate(45deg)' : 'none',
                  }}
                  aria-hidden="true"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M6 2v8M2 6h8"
                      stroke={open === i ? 'white' : '#404e5e'}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </button>

              <div
                id={`faq-answer-${i}`}
                className="faq-answer"
                style={{
                  maxHeight: open === i ? '600px' : '0',
                  paddingBottom: open === i ? '20px' : '0',
                }}
              >
                <div
                  className="px-6 text-sm leading-relaxed"
                  style={{ color: '#5a6b7d' }}
                  dangerouslySetInnerHTML={{ __html: faq.a.replace(/\n\n/g, '<br/><br/>') }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <p className="text-sm mb-4" style={{ color: '#6b7a8d' }}>
            Sorunuzu burada bulamadınız mı?
          </p>
          <a
            href="https://wa.me/905403363873?text=Merhaba,%20sineklik%20sistemi%20hakkında%20bir%20sorum%20var."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm"
            style={{ background: '#404e5e' }}
          >
            WhatsApp'tan Sorun
          </a>
        </div>
      </div>
    </section>
  )
}
