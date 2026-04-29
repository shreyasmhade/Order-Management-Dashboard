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

  return (
    <div>
      <input
        type="text"
        placeholder="Search Orders..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {sortedOrders.length === 0 ? (
        <h3>No Orders Found</h3>
      ) : (
        <table>
          <thead>
            <tr>
              <th onClick={() => handleSort("orderId")}>Order ID</th>
              <th onClick={() => handleSort("userId")}>User ID</th>
              <th onClick={() => handleSort("totalItems")}>Total Items</th>
              <th onClick={() => handleSort("cartValue")}>Cart Value</th>
              <th onClick={() => handleSort("priority")}>Priority</th>
              <th onClick={() => handleSort("reviewScore")}>Review Score</th>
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
                  <td>${order.cartValue}</td>
                  <td>
                    <span
                      style={{
                        backgroundColor: getPriorityColor(order.priority),
                        color: "white",
                        padding: "5px 10px",
                        borderRadius: "5px",
                      }}
                    >
                      {order.priority}
                    </span>
                  </td>
                  <td>{order.reviewScore} / 5</td>
                  <td>
                    <button
                      onClick={() =>
                        setExpandedOrder(
                          expandedOrder === order.orderId ? null : order.orderId
                        )
                      }
                    >
                      {expandedOrder === order.orderId ? "Hide" : "Show"}
                    </button>
                  </td>
                </tr>

                {expandedOrder === order.orderId && (
                  <tr>
                    <td colSpan="7">
                      <div className="details-box">
                        <h3>Cart Items</h3>

                        <table className="inner-table">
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
                                <td>${item.itemCost}</td>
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
      )}
    </div>
  );
}

export default OrdersTable;
