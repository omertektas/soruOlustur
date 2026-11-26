import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "İletişim ve Künye",
  description: `${siteConfig.name} iletişim bilgileri, künye, KVKK başvuruları ve içerik bildirimleri.`,
  path: routes.contact,
});

const { owner } = siteConfig;
const mail = <a href={`mailto:${owner.email}`}>{owner.email}</a>;

export default function ContactPage() {
  return (
    <article className="narrow legal">
      <header className="page-head">
        <p className="eyebrow">Yasal</p>
        <h1>İletişim ve Künye</h1>
        <p className="lede">Her türlü soru, öneri, düzeltme ve bildirim için bize e-posta ile ulaşabilirsiniz.</p>
      </header>

      <div className="prose">
        <h2>Künye</h2>
        <div className="table-scroll">
          <table>
          <tbody>
            <tr>
              <th>Site</th>
              <td>
                {siteConfig.name} ({siteConfig.url.replace("https://", "")})
              </td>
            </tr>
            <tr>
              <th>Yayıncı (içerik sağlayıcı) ve veri sorumlusu</th>
              <td>{owner.name} (gerçek kişi)</td>
            </tr>
            <tr>
              <th>E-posta</th>
              <td>{mail}</td>
            </tr>
            <tr>
              <th>Konum</th>
              <td>{owner.location}</td>
            </tr>
            <tr>
              <th>Yer sağlayıcı (barındırma)</th>
              <td>Vercel Inc. (vercel.com)</td>
            </tr>
            <tr>
              <th>Veritabanı ve üyelik altyapısı</th>
              <td>Supabase Inc. (supabase.com)</td>
            </tr>
          </tbody>
          </table>
        </div>

        <h2>Genel iletişim</h2>
        <p>
          Bir cevaptaki hatayı bildirmek, öneride bulunmak veya sorularınızı iletmek için {mail} adresine yazabilirsiniz.
        </p>

        <h2>KVKK başvuruları</h2>
        <p>
          Kişisel verilerinizle ilgili haklarınızı kullanmak için başvurunuzu, sitede kayıtlı e-posta adresinizden {mail}{" "}
          adresine &quot;KVKK Başvurusu&quot; konu başlığıyla gönderebilirsiniz. Başvurunuzda adınız, soyadınız, sitede kayıtlı
          e-posta adresiniz ve talebiniz yer almalıdır. Başvurular en geç 30 gün içinde ücretsiz olarak yanıtlanır. Hesabınızı
          silmek için başvuru yapmanıza gerek yoktur; <Link href={routes.account}>Hesabım</Link> sayfasından doğrudan
          silebilirsiniz. Ayrıntılar: <Link href={routes.privacy}>Gizlilik Politikası ve KVKK Aydınlatma Metni</Link>.
        </p>

        <h2>Hukuka aykırı içerik ve hak ihlali bildirimi</h2>
        <p>
          Sitede hukuka aykırı olduğunu veya kişilik haklarınızı, telif haklarınızı ya da başka bir hakkınızı ihlal ettiğini
          düşündüğünüz bir içerik varsa, {mail} adresine &quot;İçerik Bildirimi&quot; konu başlığıyla aşağıdaki bilgileri
          gönderin:
        </p>
        <ul>
          <li>İçeriğin bulunduğu sayfanın tam adresi (URL)</li>
          <li>İhlal edildiğini düşündüğünüz hak ve gerekçeniz</li>
          <li>Adınız, soyadınız ve size ulaşabileceğimiz e-posta adresi</li>
        </ul>
        <p>
          Bildirimler 5651 sayılı İnternet Ortamında Yapılan Yayınların Düzenlenmesi ve Bu Yayınlar Yoluyla İşlenen Suçlarla
          Mücadele Edilmesi Hakkında Kanun ve ilgili mevzuat çerçevesinde incelenir ve kanuni süreler içinde yanıtlanır;
          haklı bulunan içerikler yayından kaldırılır.
        </p>
        <p>
          İlgili sayfalar: <Link href={routes.terms}>Kullanım Koşulları</Link>
        </p>
      </div>
    </article>
  );
}
