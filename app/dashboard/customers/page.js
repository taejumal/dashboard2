import { fetchCustomers } from "../../lib/data";

export default async function CustomersPage() {
  const customers = await fetchCustomers();

  return (
    <>
      <div className="dashboard-heading"><div><p className="eyebrow muted">YOUR NETWORK</p><h1>고객</h1><p>고객과 거래 내역을 관리하세요.</p></div><button className="primary-button" type="button">＋ 고객 추가</button></div>
      <section className="customer-grid">{customers.map((customer) => <article className="panel customer-card" key={customer.email}><div className={`customer-avatar ${customer.tone}`}>{customer.initial}</div><h2>{customer.name}</h2><p>{customer.email}</p><div className="customer-stats"><span><small>송장</small><strong>{customer.invoiceCount}건</strong></span><span><small>누적 금액</small><strong>{customer.totalLabel}</strong></span></div><button className="customer-link" type="button">고객 정보 보기 <span>↗</span></button></article>)}</section>
    </>
  );
}
