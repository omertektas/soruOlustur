import type { Metadata } from "next";
import Link from "next/link";
import { DifficultyBadge } from "@/components/DifficultyBadge";
import { requireUser } from "@/lib/auth";
import { listOwnQuestions } from "@/lib/data/questions";
import { pageMetadata } from "@/lib/seo";
import { routes } from "@/lib/site";
import { createServerSupabase } from "@/lib/supabase/server";
import { STATUS_LABELS } from "@/lib/types";
import { deleteAccount } from "./actions";

export const metadata: Metadata = pageMetadata({
  title: "Hesabım",
  description: "Eklediğin sorular ve onay durumları.",
  path: routes.account,
  noIndex: true,
});

const DELETE_ERRORS: Record<string, string> = {
  onay: "Hesabını silmek için onay kutusunu işaretlemelisin.",
  silme: "Hesabın silinirken bir sorun oluştu. Lütfen tekrar dene veya bize e-posta ile ulaş.",
};

type Props = { searchParams: Promise<{ hata?: string }> };

export default async function AccountPage({ searchParams }: Props) {
  const user = await requireUser(routes.account);
  const { hata } = await searchParams;
  const deleteError = hata ? DELETE_ERRORS[hata] : undefined;
  const questions = await listOwnQuestions(await createServerSupabase(), user.id);

  return (
    <div className="narrow">
      <header className="page-head row-between">
        <div>
          <h1>Merhaba, {user.displayName}</h1>
          <p className="muted">{user.email}</p>
        </div>
        <form action={routes.signOut} method="post">
          <button type="submit" className="btn btn-ghost">
            Çıkış yap
          </button>
        </form>
      </header>

      <section className="section">
        <div className="row-between">
          <h2 className="section-title">Eklediğin sorular</h2>
          <Link href={routes.submit} className="btn">
            Yeni soru
          </Link>
        </div>
        {questions.length === 0 ? (
          <p className="empty">Henüz soru eklemedin.</p>
        ) : (
          <ul className="own-list">
            {questions.map((q) => (
              <li key={q.id} className="own-item">
                <div className="own-main">
                  {q.status === "approved" ? (
                    <Link href={routes.question(q.slug)} className="own-title">
                      {q.title}
                    </Link>
                  ) : (
                    <span className="own-title">{q.title}</span>
                  )}
                  <span className="qrow-meta">
                    <DifficultyBadge value={q.difficulty} />
                    <span>{q.profession.shortName}</span>
                    <span>{q.topic.name}</span>
                  </span>
                  {q.status === "rejected" && q.rejectionReason && (
                    <p className="small muted">Ret nedeni: {q.rejectionReason}</p>
                  )}
                </div>
                <span className={`status status-${q.status}`}>{STATUS_LABELS[q.status]}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="section danger-zone" aria-labelledby="delete-account">
        <h2 className="section-title" id="delete-account">
          Hesabı sil
        </h2>
        <p className="muted">
          Hesabını sildiğinde e-posta adresin, şifren, profilin ve henüz onaylanmamış soruların kalıcı olarak silinir. Onaylanıp
          yayınlanmış soruların, yazar bilgisi kaldırılarak anonim şekilde yayında kalır. Bu işlem geri alınamaz. Ayrıntılar:{" "}
          <Link href={routes.privacy}>Gizlilik Politikası</Link>.
        </p>
        <form action={deleteAccount} className="form">
          <label className="check">
            <input type="checkbox" name="confirm" required />
            <span>Hesabımın ve yukarıda belirtilen verilerimin kalıcı olarak silineceğini anlıyorum.</span>
          </label>
          {deleteError && (
            <p className="notice notice-error" role="alert">
              {deleteError}
            </p>
          )}
          <div>
            <button type="submit" className="btn btn-signout">
              Hesabımı kalıcı olarak sil
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
