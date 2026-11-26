import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Kullanım Koşulları",
  description: `${siteConfig.name} internet sitesinin ve üyeliğin kullanım koşulları.`,
  path: routes.terms,
});

const { owner } = siteConfig;

export default function TermsPage() {
  return (
    <article className="narrow legal">
      <header className="page-head">
        <p className="eyebrow">Yasal</p>
        <h1>Kullanım Koşulları</h1>
        <p className="muted small">Son güncelleme: {siteConfig.legalUpdatedAt}</p>
      </header>

      <div className="prose">
        <h2>1. Taraflar ve kapsam</h2>
        <p>
          Bu koşullar, {siteConfig.name} ({siteConfig.url.replace("https://", "")}) internet sitesinin
          (&quot;Site&quot;) kullanımını düzenler. Site, <strong>{owner.name}</strong> (&quot;Site Sahibi&quot;)
          tarafından yayınlanmaktadır. Siteyi kullanan veya siteye üye olan herkes (&quot;Kullanıcı&quot;) bu koşulları
          kabul etmiş sayılır. Koşulları kabul etmiyorsanız lütfen siteyi kullanmayın.
        </p>

        <h2>2. Hizmetin niteliği</h2>
        <ul>
          <li>Site, mülakatlara hazırlık amacıyla ücretsiz soru ve cevap içerikleri sunar.</li>
          <li>
            İçerikler genel bilgilendirme ve eğitim amaçlıdır, özet niteliğindedir. Doğruluğu, güncelliği ve eksiksizliği
            için azami özen gösterilmekle birlikte garanti verilmez; içerikleri resmi dokümantasyonla doğrulamanız önerilir.
          </li>
          <li>Site, herhangi bir mülakatta veya işe alım sürecinde başarı garantisi vermez.</li>
          <li>Site Sahibi, hizmeti önceden bildirmeksizin değiştirme, askıya alma veya sonlandırma hakkını saklı tutar.</li>
        </ul>

        <h2>3. Üyelik</h2>
        <ul>
          <li>Soru göndermek için üye olmanız gerekir. Soruları okumak için üyelik gerekmez.</li>
          <li>
            Üye olmak için 18 yaşını doldurmuş olmanız gerekir. 18 yaşından küçükler ancak veli veya vasilerinin izniyle üye
            olabilir.
          </li>
          <li>Kayıt sırasında doğru bir e-posta adresi vermeyi ve bu adresi doğrulamayı kabul edersiniz.</li>
          <li>
            Şifrenizin güvenliğinden ve hesabınız üzerinden yapılan işlemlerden siz sorumlusunuz. Hesabınızın izinsiz
            kullanıldığını fark ederseniz derhal bildirin.
          </li>
          <li>
            Hesabınızı <Link href={routes.account}>Hesabım</Link> sayfasından istediğiniz zaman silebilirsiniz.
          </li>
        </ul>

        <h2>4. Kullanıcı içerikleri</h2>
        <ul>
          <li>
            Gönderdiğiniz sorular, cevaplar, ipuçları ve öneriler (&quot;Kullanıcı İçeriği&quot;) editör incelemesinden
            geçer. Site Sahibi, içeriği yayınlamama, düzenleme, kısaltma, düzeltme veya yayından kaldırma hakkına sahiptir.
          </li>
          <li>
            Kullanıcı İçeriği üzerindeki haklarınız sizde kalır. İçeriği göndererek Site Sahibi&apos;ne; içeriği Sitede ve
            Site&apos;nin tanıtımında çoğaltma, işleme (düzenleme ve çeviri dahil), yayma, temsil etme ve umuma iletme
            haklarını, dünya genelinde, ücretsiz, süresiz ve münhasır olmayan şekilde vermiş olursunuz.
          </li>
          <li>
            Yayınlanan içerik, görünen adınızla birlikte herkese açık olarak gösterilir. Hesabınızı silmeniz halinde
            yayınlanmış içerikler, yazar bilgisi kaldırılarak anonim şekilde yayında kalabilir.
          </li>
          <li>
            Gönderdiğiniz içeriğin size ait olduğunu veya paylaşma hakkına sahip olduğunuzu kabul edersiniz. Başkalarına ait
            telif hakkıyla korunan metinleri (kitap, kurs, ücretli soru bankası vb.) kopyalamak yasaktır.
          </li>
          <li>
            Bir şirketle imzaladığınız gizlilik sözleşmesine (NDA) veya işe alım süreci kurallarına aykırı bilgi paylaşmak
            sizin sorumluluğunuzdadır. Bu tür bir kısıtlamaya tabi olduğunuz soruları göndermeyin.
          </li>
        </ul>

        <h2>5. Yasaklanan kullanımlar</h2>
        <p>Siteyi kullanırken aşağıdakileri yapmamayı kabul edersiniz:</p>
        <ul>
          <li>Hukuka, genel ahlaka veya kişilik haklarına aykırı; hakaret, tehdit, ayrımcılık veya nefret içeren paylaşımlar</li>
          <li>Başkalarına ait kişisel verileri, iletişim bilgilerini veya gizli bilgileri paylaşmak</li>
          <li>Reklam, spam veya alakasız içerik göndermek</li>
          <li>Sitenin içeriğini otomatik araçlarla toplu olarak kopyalamak veya başka bir yerde yeniden yayınlamak</li>
          <li>
            Sitenin güvenliğini test etmek, aşmaya çalışmak, başka kullanıcıların hesaplarına erişmek veya hizmeti aksatacak
            şekilde yük oluşturmak
          </li>
        </ul>
        <p>Bu kurallara aykırı davranan kullanıcıların içerikleri kaldırılabilir ve hesapları askıya alınabilir veya silinebilir.</p>

        <h2>6. Fikri mülkiyet</h2>
        <ul>
          <li>
            Sitenin tasarımı, yazılımı ve editörler tarafından hazırlanan içerikler Site Sahibi&apos;ne aittir ve 5846 sayılı
            Fikir ve Sanat Eserleri Kanunu kapsamında korunur.
          </li>
          <li>
            İçerikleri kişisel çalışma amacıyla okuyabilir, kaynak göstererek kısa alıntı yapabilirsiniz. İçeriklerin izinsiz
            olarak toplu kopyalanması, başka bir sitede, uygulamada veya yayında kullanılması yasaktır.
          </li>
          <li>
            Sitede adı geçen ürün, şirket ve teknoloji adları sahiplerine aittir ve yalnızca bilgilendirme amacıyla
            kullanılmıştır.
          </li>
        </ul>

        <h2>7. Sorumluluğun sınırlandırılması</h2>
        <p>
          Site &quot;olduğu gibi&quot; sunulur. Site Sahibi; içeriklerin kullanılmasından doğabilecek doğrudan veya dolaylı
          zararlardan, hizmetteki kesinti ve hatalardan ve kullanıcıların paylaştığı içeriklerden, kanunen sınırlandırılması
          mümkün olan ölçüde sorumlu değildir. Kasıt ve ağır ihmal halleri ile kanunen sınırlandırılamayan sorumluluklar
          saklıdır.
        </p>

        <h2>8. Hukuka aykırı içerik bildirimi</h2>
        <p>
          Sitede hukuka aykırı olduğunu veya haklarınızı ihlal ettiğini düşündüğünüz bir içerik görürseniz, ilgili sayfanın
          adresi ve gerekçenizle birlikte <a href={`mailto:${owner.email}`}>{owner.email}</a> adresine bildirebilirsiniz.
          Bildirimler, 5651 sayılı Kanun ve ilgili mevzuat çerçevesinde incelenir; haklı bulunan içerikler yayından
          kaldırılır. Ayrıntılar için <Link href={routes.contact}>İletişim</Link> sayfasına bakın.
        </p>

        <h2>9. Kişisel veriler</h2>
        <p>
          Kişisel verilerinizin işlenmesine ilişkin bilgiler{" "}
          <Link href={routes.privacy}>Gizlilik Politikası ve KVKK Aydınlatma Metni</Link>&apos;nde yer alır.
        </p>

        <h2>10. Değişiklikler</h2>
        <p>
          Site Sahibi bu koşulları gerektiğinde güncelleyebilir. Güncel koşullar bu sayfada yayınlandığı tarihte yürürlüğe
          girer. Değişiklikten sonra siteyi kullanmaya devam etmeniz güncel koşulları kabul ettiğiniz anlamına gelir.
        </p>

        <h2>11. Uygulanacak hukuk</h2>
        <p>
          Bu koşullar Türkiye Cumhuriyeti hukukuna tabidir. Uyuşmazlıklarda Türkiye Cumhuriyeti mahkemeleri ve icra daireleri
          yetkilidir; tüketici sıfatına sahip kullanıcıların kanundan doğan hakları saklıdır.
        </p>
      </div>
    </article>
  );
}
