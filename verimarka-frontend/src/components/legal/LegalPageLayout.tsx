import type { ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Footer from "../layout/Footer";
import Header from "../layout/Header";
import { buildTabPath } from "../../lib/app-utils";
import { getLocaleFromPathname, withLocalePath } from "../../lib/locales";
import { tabs } from "../../lib/mockData";
import type { TabName } from "../../types/app";

const legalDocuments = [
  { path: "/terms", label: "서비스 이용약관" },
  { path: "/privacy", label: "개인정보 처리방침" },
  { path: "/support", label: "고객센터 및 이용 안내" },
] as const;

interface LegalPageLayoutProps {
  title: string;
  updatedAt: string;
  summary?: string;
  children: ReactNode;
}

export default function LegalPageLayout({ title, updatedAt, summary, children }: LegalPageLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const currentLocale = getLocaleFromPathname(location.pathname) || "ko";
  const currentPath = location.pathname.replace(`/${currentLocale}`, "") || "/";

  function moveToTab(tab: TabName) {
    navigate(buildTabPath(tab, { locale: currentLocale }));
  }

  return (
    <div className="page-shell legal-shell">
      <Header
        tabs={tabs}
        activeTab={null}
        loading={false}
        isLoggedIn={false}
        displayName=""
        avatarInitial=""
        onMoveTab={moveToTab}
        onOpenLogin={() => moveToTab("home")}
        onOpenSignup={() => moveToTab("home")}
        onLogout={() => undefined}
        showAuthActions={false}
      />

      <main className="legal-main">
        <div className="legal-page">
          <aside className="legal-sidebar" aria-label="약관 및 정책 문서 목록">
            <a className="legal-back-link" href={withLocalePath("/", currentLocale)}>
              홈으로 돌아가기
            </a>
            <div className="legal-sidebar-heading">약관 및 방침</div>
            <nav className="legal-nav">
              {legalDocuments.map((document) => {
                const href = withLocalePath(document.path, currentLocale);
                const active = currentPath === document.path || (currentPath === "/legal" && document.path === "/terms");

                return (
                  <a
                    key={document.path}
                    className={active ? "legal-nav-link legal-nav-link--active" : "legal-nav-link"}
                    href={href}
                    aria-current={active ? "page" : undefined}
                  >
                    {document.label}
                  </a>
                );
              })}
            </nav>
          </aside>

          <article className="legal-card">
            <p className="legal-eyebrow">VeriMarka 정책 문서</p>
            <h1>{title}</h1>
            {summary ? <p className="legal-summary">{summary}</p> : null}
            <div className="legal-meta-grid" aria-label="문서 정보">
              <div className="legal-meta-item">
                <span>마지막 수정일</span>
                <strong>{updatedAt}</strong>
              </div>
              <div className="legal-meta-item">
                <span>적용 서비스</span>
                <strong>VeriMarka 웹 서비스</strong>
              </div>
            </div>
            <div className="legal-notice">
              <strong>법률 문서 안내</strong>
              <p>약관 및 정책 문서는 한국어 원문을 기준으로 제공됩니다. 운영자 고지 항목은 서비스 확정 정보에 맞춰 업데이트될 수 있습니다.</p>
            </div>
            <div className="legal-content">{children}</div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
