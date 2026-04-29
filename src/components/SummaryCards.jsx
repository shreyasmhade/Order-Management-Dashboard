function SummaryCards({ summary }) {
  return (
    <div className="summary-container">

      <div className="card">
        <h3>Total Orders</h3>
        <p>{summary.totalOrders}</p>
      </div>

      <div className="card">
        <h3>Average Order Value</h3>
        <p>${summary.averageOrderValue}</p>
      </div>

      <div className="card">
        <h3>High Priority Orders</h3>
        <p>{summary.highPriorityOrders}</p>
      </div>

    </div>
  );
}

export default SummaryCards;
