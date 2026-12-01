import Image from "next/image";
import Link from "next/link";
import styles from "./ui/home.module.css";

export default function HomePage() {
  return (
    <main className={styles.home}>
      <header className={styles.brandBanner}>
        <Link className={`${styles.brand} brand-lusitana`} href="/" aria-label="Acme 홈">
          <svg className={styles.brandIcon} viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="13.5" stroke="currentColor" strokeWidth="2" />
            <ellipse cx="16" cy="16" rx="6" ry="13" stroke="currentColor" strokeWidth="2" />
            <path d="M3 16h26M5.5 9.5h21M5.5 22.5h21" stroke="currentColor" strokeWidth="2" />
          </svg>
          Acme
        </Link>
      </header>

      <section className={styles.content} aria-label="Next.js 대시보드 소개">
        <div className={styles.intro}>
          <p className={`${styles.introText} brand-lusitana`}>
            <strong>Acme에 오신 것을 환영합니다.</strong> 이 화면은 Vercel과 함께하는{" "}
            <a className={styles.courseLink} href="https://nextjs.org/learn/">
              Next.js Learn Course
            </a>
            의 대시보드 실습 예제입니다.
          </p>

          <div className={styles.actions}>
            <Link className={styles.primaryAction} href="/dashboard">
              대시보드 열기 <span aria-hidden="true">→</span>
            </Link>
            <Link className={styles.secondaryAction} href="/javascript">
              JavaScript 실습 보기
            </Link>
          </div>
        </div>

        <div className={styles.preview}>
          <Image
            className={styles.desktopImage}
            src="/hero-desktop.png"
            width={1000}
            height={760}
            alt="대시보드 화면의 데스크톱 미리보기"
          />
          <Image
            className={styles.mobileImage}
            src="/hero-mobile.png"
            width={560}
            height={620}
            alt="대시보드 화면의 모바일 미리보기"
          />
        </div>
      </section>
    </main>
  );
}
