import LikeButton from "./ui/like-button";
import styles from "./ui/home.module.css";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";

const people = [
  { name: "Ada Lovelace", role: "수학자", initial: "A", status: "active" },
  { name: "Grace Hopper", role: "컴퓨터 과학자", initial: "G", status: "pending" },
  { name: "Margaret Hamilton", role: "소프트웨어 엔지니어", initial: "M", status: "inactive" },
];

const statusLabels = {
  active: "활동 중",
  pending: "대기 중",
  inactive: "오프라인",
};

function Header({ title = "Develop. Preview. Ship." }) {
  return (
    <header className="hero">
      <picture className="hero-art" aria-hidden="true">
        <source media="(max-width: 600px)" srcSet="/hero-mobile.svg" />
        <Image src="/hero-desktop.svg" alt="" fill sizes="(max-width: 600px) 190px, 360px" priority />
      </picture>
      <div className="hero-mark" aria-hidden="true">R</div>
      <div className="hero-copy-wrap">
        <p className="eyebrow">NEXT.JS FOUNDATIONS · 02</p>
        <h1>{title}</h1>
        <p className="hero-copy">React에서 Next.js로, 서버와 클라이언트 컴포넌트를 살펴봐요.</p>
      </div>
      <span className="hero-spark" aria-hidden="true">✳</span>
    </header>
  );
}

export default function HomePage() {
  return (
    <main className="page-shell">
      <div className="topbar">
        <Link className="wordmark" href="#home" aria-label="Next.js 실습 홈">
          <span className="wordmark-icon">✳</span><span className="brand-lusitana">studio<span className="wordmark-dot">.</span></span>
        </Link>
        <div className="topbar-actions"><Link className="lesson-chip" href="/javascript">JavaScript 실습 ↗</Link><Link className="lesson-chip" href="/dashboard"><span className="status-dot" /> <span className="font-semibold">대시보드 ↗</span></Link></div>
      </div>

      <section className="lesson-card" id="home">
        <Header title="Develop. Preview. Ship." />
        <div className="card-content">
          <div className="section-heading">
            <div>
              <p className={styles.sectionLabel}>SERVER COMPONENT · PROPS</p>
              <h2 className={styles.sectionTitle}>오늘의 빌더들</h2>
            </div>
            <span className="people-count">{people.length} people</span>
          </div>

          <ul className="people-list">
            {people.map((person, index) => (
              <li className="person-row" key={person.name}>
                <span className={`avatar avatar-${index + 1}`} aria-hidden="true">{person.initial}</span>
                <span className="person-name">{person.name}</span>
                <span className="person-role">{person.role}</span>
                <span className={clsx(styles.statusBadge, {
                  [styles.activeStatus]: person.status === "active",
                  [styles.pendingStatus]: person.status === "pending",
                  [styles.inactiveStatus]: person.status === "inactive",
                })}>
                  {statusLabels[person.status]}
                </span>
                <span className="row-arrow" aria-hidden="true">↗</span>
              </li>
            ))}
          </ul>

          <div className="card-footer">
            <div className="footer-note"><span className="live-dot" /> 상태 버튼은 클라이언트에서 동작합니다</div>
            <LikeButton />
          </div>
        </div>
      </section>

      <footer className="page-footer">
        <span>LEARNING BY BUILDING</span>
        <span>02 <i>/</i> 06</span>
      </footer>
    </main>
  );
}
