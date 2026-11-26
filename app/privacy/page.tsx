import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Gizlilik Politikası ve KVKK Aydınlatma Metni",
  description: `${siteConfig.name} kişisel verilerin işlenmesine ilişkin aydınlatma metni ve çerez politikası.`,
  path: routes.privacy,
});

const { owner } = siteConfig;

export default function PrivacyPage() {
  return (
    <article className="narrow legal">
      <header className="page-head">
        <p className="eyebrow">Yasal</p>
        <h1>Gizlilik Politikası ve KVKK Aydınlatma Metni</h1>
        <p className="muted small">Son güncelleme: {siteConfig.legalUpdatedAt}</p>
      </header>

      <div className="prose">
        <p>
          Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) 10. maddesi ve Aydınlatma
          Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca, {siteConfig.name}{" "}
          ({siteConfig.url.replace("https://", "")}) internet sitesini ziyaret eden ve siteye üye olan kişilerin kişisel
          verilerinin nasıl işlendiğini açıklamak için hazırlanmıştır.
        </p>

        <h2>1. Veri sorumlusu</h2>
        <p>
          Kişisel verileriniz, veri sorumlusu sıfatıyla <strong>{owner.name}</strong> (gerçek kişi, {owner.location})
          tarafından işlenmektedir. İletişim: <a href={`mailto:${owner.email}`}>{owner.email}</a>
        </p>

        <h2>2. İşlenen kişisel veriler</h2>
        <div className="table-scroll">
          <table>
          <thead>
            <tr>
              <th>Kategori</th>
              <th>Veriler</th>
              <th>Kimden</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Kimlik</td>
              <td>Kayıt sırasında belirlediğiniz görünen ad</td>
              <td>Üyeler</td>
            </tr>
            <tr>
              <td>İletişim</td>
              <td>E-posta adresi</td>
              <td>Üyeler</td>
            </tr>
            <tr>
              <td>Müşteri işlem</td>
              <td>Gönderdiğiniz sorular, cevaplar ve alan/konu önerileri; bunların onay durumu ve tarihleri</td>
              <td>Üyeler</td>
            </tr>
            <tr>
              <td>İşlem güvenliği</td>
              <td>
                Şifrenizin geri döndürülemez şekilde özetlenmiş (hash) hali, oturum bilgileri, giriş tarihleri; IP adresi ve
                tarayıcı bilgisi içeren sunucu ve güvenlik kayıtları
              </td>
              <td>Üyeler ve ziyaretçiler</td>
            </tr>
          </tbody>
          </table>
        </div>
        <p>
          Şifreniz açık haliyle hiçbir zaman saklanmaz ve görülemez. Ziyaret istatistikleri için yalnızca ziyaret edilen
          sayfanın adresi ve günlük toplam sayılar tutulur; bu sayılar IP adresi, çerez veya kullanıcı hesabıyla
          ilişkilendirilmez. Sitede reklam, pazarlama veya üçüncü taraf analiz araçları kullanılmaz.
        </p>

        <h2>3. İşleme amaçları</h2>
        <ul>
          <li>Üyelik hesabının oluşturulması, e-posta adresinin doğrulanması ve hesabın yönetilmesi</li>
          <li>Gönderdiğiniz soruların incelenmesi, onaylanması ve görünen adınızla birlikte yayınlanması</li>
          <li>Sitenin güvenliğinin sağlanması, kötüye kullanımın ve yetkisiz erişimin önlenmesi</li>
          <li>Sitenin işleyişinin sürdürülmesi ve genel kullanım istatistiklerinin tutulması</li>
          <li>Taleplerinizin ve başvurularınızın yanıtlanması</li>
          <li>Yetkili kurum ve kuruluşlardan gelen taleplerin karşılanması ve hukuki yükümlülüklerin yerine getirilmesi</li>
        </ul>

        <h2>4. Hukuki sebepler ve toplama yöntemi</h2>
        <p>Kişisel verileriniz KVKK 5. maddesinin 2. fıkrasında yer alan şu hukuki sebeplere dayanılarak işlenir:</p>
        <ul>
          <li>
            <strong>(c)</strong> Üyelik sözleşmesinin kurulması ve ifası için gerekli olması (hesap, giriş, soru gönderme)
          </li>
          <li>
            <strong>(ç)</strong> Veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi
          </li>
          <li>
            <strong>(e)</strong> Bir hakkın tesisi, kullanılması veya korunması
          </li>
          <li>
            <strong>(f)</strong> İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru
            menfaati (güvenlik kayıtları, kötüye kullanımın önlenmesi, istatistik)
          </li>
        </ul>
        <p>
          Verileriniz; kayıt ve soru ekleme formları aracılığıyla sizin tarafınızdan, siteyi kullanırken ise sunucu
          kayıtları, oturum çerezi ve tarayıcı depolaması gibi otomatik yollarla elektronik ortamda toplanır. Açık rızaya
          dayalı bir işleme faaliyeti yürütülmemektedir.
        </p>

        <h2>5. Kişisel verilerin aktarılması</h2>
        <p>
          Site, aşağıdaki hizmet sağlayıcıların altyapısı üzerinde çalışır. Bu sağlayıcılar verileri yalnızca hizmeti
          sunmak amacıyla, veri işleyen sıfatıyla işler:
        </p>
        <div className="table-scroll">
          <table>
          <thead>
            <tr>
              <th>Sağlayıcı</th>
              <th>Hizmet</th>
              <th>Konum</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Supabase Inc.</td>
              <td>Veritabanı, üyelik ve kimlik doğrulama, doğrulama e-postalarının gönderimi</td>
              <td>Sunucular Avrupa Birliği (İrlanda); şirket ABD</td>
            </tr>
            <tr>
              <td>Vercel Inc.</td>
              <td>Sitenin barındırılması ve sunulması</td>
              <td>ABD ve küresel sunucu ağı</td>
            </tr>
            <tr>
              <td>Cloudflare, Inc.</td>
              <td>Alan adı (DNS) yönetimi</td>
              <td>ABD ve küresel sunucu ağı</td>
            </tr>
          </tbody>
          </table>
        </div>
        <p>
          Bu sağlayıcıların sunucuları yurt dışında bulunduğundan, kişisel verileriniz KVKK 9. maddesi kapsamında yurt dışına
          aktarılmaktadır. Aktarım, Kanun&apos;un 9. maddesinde öngörülen uygun güvencelerden standart sözleşme yoluyla
          yapılır.
        </p>
        <p>
          Görünen adınız ve onaylanan sorularınız sitede herkese açık olarak yayınlanır. Bunun dışında kişisel verileriniz
          üçüncü kişilerle paylaşılmaz, satılmaz; yalnızca kanunen yetkili kamu kurum ve kuruluşlarına, talep halinde ve
          mevzuatın öngördüğü ölçüde aktarılabilir.
        </p>

        <h2>6. Saklama süresi</h2>
        <ul>
          <li>Üyelik verileriniz hesabınız açık olduğu sürece saklanır.</li>
          <li>
            Hesabınızı <Link href={routes.account}>Hesabım</Link> sayfasından istediğiniz zaman silebilirsiniz. Hesap
            silindiğinde e-posta adresiniz, şifreniz, profiliniz ve onaylanmamış sorularınız silinir. Onaylanıp yayınlanmış
            sorularınız, yazar bilgisi kaldırılarak anonim şekilde yayında kalabilir.
          </li>
          <li>
            Silinen veriler, altyapı sağlayıcıların otomatik yedeklerinden yedekleme döngüsü tamamlandığında kendiliğinden
            silinir.
          </li>
          <li>
            Güvenlik ve sunucu kayıtları, altyapı sağlayıcılarının belirlediği süreler boyunca ve mevzuatın öngördüğü süreler
            saklı kalmak kaydıyla tutulur.
          </li>
        </ul>

        <h2>7. KVKK kapsamındaki haklarınız</h2>
        <p>KVKK 11. maddesi uyarınca veri sorumlusuna başvurarak:</p>
        <ul>
          <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
          <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
          <li>İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
          <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
          <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
          <li>KVKK 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
          <li>Düzeltme, silme ve yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
          <li>
            Münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,
          </li>
          <li>Kanuna aykırı işleme sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
        </ul>
        <p>haklarına sahipsiniz.</p>
        <p>
          Başvurularınızı, sitede kayıtlı e-posta adresinizden <a href={`mailto:${owner.email}`}>{owner.email}</a> adresine
          gönderebilirsiniz. Başvurunuzda adınız, soyadınız, sitede kayıtlı e-posta adresiniz ve talebiniz açıkça yer
          almalıdır. Başvurular, talebin niteliğine göre en kısa sürede ve en geç 30 gün içinde ücretsiz olarak
          sonuçlandırılır. Başvurunuzun reddedilmesi, cevabın yetersiz bulunması veya süresinde cevap verilmemesi halinde
          Kişisel Verileri Koruma Kurulu&apos;na şikâyette bulunma hakkınız saklıdır.
        </p>

        <h2>8. Çerezler ve tarayıcı depolaması</h2>
        <p>Sitede yalnızca hizmetin çalışması için zorunlu olan aşağıdaki teknolojiler kullanılır:</p>
        <div className="table-scroll">
          <table>
          <thead>
            <tr>
              <th>Ad</th>
              <th>Tür</th>
              <th>Amaç</th>
              <th>Süre</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>sb-…-auth-token</code>
              </td>
              <td>Birinci taraf çerez (zorunlu)</td>
              <td>Giriş yapan üyelerin oturumunu açık tutmak. Yalnızca giriş yaptığınızda oluşur.</td>
              <td>Çıkış yapana veya oturum sona erene kadar</td>
            </tr>
            <tr>
              <td>
                <code>md-last-visit-day</code>
              </td>
              <td>Tarayıcı depolaması (localStorage)</td>
              <td>
                Günlük ziyaretçi sayısını hesaplamak için bugünün tarihini tutar. Kişisel veri içermez ve sunucuya
                kimliğinizi belirleyecek bir bilgi gönderilmez.
              </td>
              <td>Tarayıcınızdan silinene kadar</td>
            </tr>
          </tbody>
          </table>
        </div>
        <p>
          Reklam, pazarlama, sosyal medya veya üçüncü taraf analiz çerezi kullanılmaz. Zorunlu çerezler hizmetin sunulması
          için gerekli olduğundan açık rızaya tabi değildir. Tarayıcı ayarlarınızdan çerezleri ve site verilerini
          silebilir veya engelleyebilirsiniz; bu durumda giriş yapılamayabilir.
        </p>

        <h2>9. Değişiklikler</h2>
        <p>
          Bu metin gerektiğinde güncellenebilir. Güncel metin her zaman bu sayfada yayınlanır ve sayfanın başındaki tarih
          değiştirilir.
        </p>
        <p>
          İlgili sayfalar: <Link href={routes.terms}>Kullanım Koşulları</Link> ·{" "}
          <Link href={routes.contact}>İletişim</Link>
        </p>
      </div>
    </article>
  );
}
