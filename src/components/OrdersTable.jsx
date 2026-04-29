import { useState, Fragment } from "react";

function OrdersTable({ orders }) {
  const [search, setSearch] = useState("");
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  // Search Filter
  const filteredOrders = orders.filter((order) => {
    return (
      order.orderId.toString().includes(search) ||
      order.userId.toString().includes(search) ||
      order.priority.toLowerCase().includes(search.toLowerCase())
    );
  });

  // Sorting
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    if (!sortField) return 0;
    if (a[sortField] < b[sortField]) return sortOrder === "asc" ? -1 : 1;
    if (a[sortField] > b[sortField]) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  // Handle Sorting
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  // Priority Colors
  const getPriorityColor = (priority) => {
    if (priority === "High") return "red";
    if (priority === "Medium") return "orange";
    return "green";
  };

  const formatCurrency = (v) =>
    Number(v).toLocaleString(undefined, { style: "currency", currency: "USD" });

  return (
    <div>
      <div className="table-controls">
        <input
          type="text"
          placeholder="Search Orders..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {sortedOrders.length === 0 ? (
        <div className="empty-state">No Orders Found</div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th className="sortable" onClick={() => handleSort("orderId")}>Order ID</th>
                <th className="sortable" onClick={() => handleSort("userId")}>User ID</th>
                <th className="sortable" onClick={() => handleSort("totalItems")}>Total Items</th>
                <th className="sortable" onClick={() => handleSort("cartValue")}>Cart Value</th>
                <th className="sortable" onClick={() => handleSort("priority")}>Priority</th>
                <th className="sortable" onClick={() => handleSort("reviewScore")}>Review Score</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>
              {sortedOrders.map((order) => (
                <Fragment key={order.orderId}>
                  <tr>
                    <td>{order.orderId}</td>
                    <td>{order.userId}</td>
                    <td>{order.totalItems}</td>
                    <td>{formatCurrency(order.cartValue)}</td>
                    <td>
                      <span
                        className="priority-badge"
                        style={{ backgroundColor: getPriorityColor(order.priority) }}
                      >
                        {order.priority}
                      </span>
                    </td>
                    <td>{order.reviewScore} / 5</td>
                    <td>
                      <button
                        className="details-btn"
                        onClick={() =>
                          setExpandedOrder(expandedOrder === order.orderId ? null : order.orderId)
                        }
                      >
                        {expandedOrder === order.orderId ? "Hide" : "Show"}
                      </button>
                    </td>
                  </tr>

                  {expandedOrder === order.orderId && (
                    <tr className="expanded-row">
                      <td colSpan="7">
                        <div className="cart-details">
                          <h4>Cart Items</h4>

                          <table className="items-table">
                            <thead>
                              <tr>
                                <th>Product ID</th>
                                <th>Quantity</th>
                                <th>Item Cost</th>
                              </tr>
                            </thead>

                            <tbody>
                              {order.items.map((item, index) => (
                                <tr key={index}>
                                  <td>{item.productId}</td>
                                  <td>{item.quantity}</td>
                                  <td>{formatCurrency(item.itemCost)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default OrdersTable;
