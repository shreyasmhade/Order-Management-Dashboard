function SummaryCards({ summary = {} }) {
  const totalOrders = summary.totalOrders ?? 0;
  const avg = summary.averageOrderValue ?? 0;
  const high = summary.highPriorityOrders ?? 0;

  const formatCurrency = (v) =>
    v.toLocaleString(undefined, { style: "currency", currency: "USD", minimumFractionDigits: 2 });

  return (
    <div className="summary-cards">
      <div className="card">
        <div className="card-label">Total Orders</div>
        <div className="card-value">{totalOrders}</div>
      </div>

      <div className="card">
        <div className="card-label">Average Order Value</div>
        <div className="card-value">{formatCurrency(avg)}</div>
      </div>

      <div className="card">
        <div className="card-label">High Priority Orders</div>
        <div className="card-value">{high}</div>
      </div>
    </div>
  );
}

export default SummaryCards;
