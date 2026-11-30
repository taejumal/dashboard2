import Link from "next/link";
import { fetchCardData, fetchLatestInvoices, fetchRevenue } from "../lib/data";

export default async function DashboardPage() {
  // Start independent requests together to avoid a request waterfall.
  const [cardData, latestInvoices, revenue] = await Promise.all([
    fetchCardData(),
    fetchLatestInvoices(4),
    fetchRevenue(),
  ]);

  const metrics = [
    { label: "총 매출", value: cardData.paidRevenue, change: "최근 6개월", symbol: "$" },
    { label: "미결 송장", value: cardData.pendingAmount, change: `${cardData.pendingCount}건 확인 필요`, symbol: "◷" },
    { label: "전체 고객", value: `${cardData.customerCount}명`, change: `${cardData.invoiceCount}개 송장`, symbol: "♙" },
  ];
  const maxRevenue = Math.max(...revenue.map((item) => item.amount));

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow muted">TUESDAY, NOVEMBER 24</p>
          <h1>좋은 하루예요 👋</h1>
          <p>이번 달 비즈니스 현황을 한눈에 살펴보세요.</p>
        </div>
        <button className="date-button" type="button">◷ <span>최근 30일</span>⌄</button>
      </div>

      <section className="metric-grid" aria-label="주요 지표">
        {metrics.map((metric) => (
          <article className="metric-card" key={metric.label}>
            <div className="metric-top"><span>{metric.label}</span><span className="metric-symbol">{metric.symbol}</span></div>
            <strong>{metric.value}</strong>
            <small>{metric.change}</small>
          </article>
        ))}
      </section>

      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <div className="panel-heading"><div><h2>매출 개요</h2><p>지난 6개월 동안의 수입</p></div><button type="button" className="more-button" aria-label="더 보기">···</button></div>
          <div className="chart-area" role="img" aria-label="6개월 매출 추이 그래프">
            <div className="chart-lines"><i /><i /><i /><i /></div>
            <div className="bars">{revenue.map((item) => <span key={item.month} style={{ "--bar-height": `${Math.round((item.amount / maxRevenue) * 100)}%` }} />)}</div>
            <div className="chart-months">{revenue.map((item) => <span key={item.month}>{item.month}</span>)}</div>
          </div>
        </section>

        <section className="panel activity-panel">
          <div className="panel-heading"><div><h2>최근 송장</h2><p>서버에서 가져온 최신 데이터</p></div><Link className="subtle-link" href="/dashboard/invoices">모두 보기 ↗</Link></div>
          <ul className="activity-list">
            {latestInvoices.map((invoice) => (
              <li className="activity-row" key={invoice.id}>
                <span className={`activity-avatar ${invoice.tone}`}>{invoice.initial}</span>
                <span className="activity-copy"><strong>{invoice.name}</strong><small>{invoice.id} · {invoice.dateLabel}</small></span>
                <span className="activity-amount">{invoice.amountLabel}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
