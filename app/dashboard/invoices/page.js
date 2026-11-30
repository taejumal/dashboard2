import { fetchInvoices } from "../../lib/data";

const labels = { paid: "결제 완료", pending: "대기 중" };

export default async function InvoicesPage() {
  const invoices = await fetchInvoices();

  return (
    <>
      <div className="dashboard-heading"><div><p className="eyebrow muted">BILLING</p><h1>송장</h1><p>고객에게 보낸 송장을 확인하세요.</p></div><button className="primary-button" type="button">＋ 새 송장</button></div>
      <section className="panel table-panel">
        <div className="panel-heading"><div><h2>최근 송장</h2><p>총 {invoices.length}개의 송장</p></div><button className="search-button" type="button">⌕ <span>검색</span></button></div>
        <div className="table-scroll"><table><thead><tr><th>송장 번호</th><th>고객</th><th>날짜</th><th>금액</th><th>상태</th></tr></thead><tbody>{invoices.map((invoice) => <tr key={invoice.id}><td className="invoice-id">{invoice.id}</td><td>{invoice.name}</td><td>{invoice.dateLabel}</td><td>{invoice.amountLabel}</td><td><span className={`table-status ${invoice.status === "pending" ? "waiting" : "paid"}`}>{labels[invoice.status]}</span></td></tr>)}</tbody></table></div>
      </section>
    </>
  );
}
