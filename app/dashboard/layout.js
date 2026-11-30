import Link from "next/link";
import NavLinks from "../ui/nav-links";

export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <Link className="dashboard-brand" href="/dashboard">
          <span className="brand-symbol">✳</span>
          <span className="brand-lusitana">studio<span className="wordmark-dot">.</span><small>FINANCE</small></span>
        </Link>
        <NavLinks />
        <div className="sidebar-bottom"><span className="status-dot" /> 실습 데이터</div>
      </aside>
      <section className="dashboard-main">
        <header className="dashboard-topbar">
          <span className="breadcrumb">워크스페이스 <b>/</b> 대시보드</span>
          <Link href="/" className="back-home">← React 실습 홈</Link>
        </header>
        <div className="dashboard-content">{children}</div>
      </section>
    </div>
  );
}
