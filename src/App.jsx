import { useEffect, useState } from "react";

import "./App.css";

import SummaryCards from "./components/SummaryCards";

import OrdersTable from "./components/OrdersTable";

import { getOrders } from "./services/api";

function App() {

  const [orders, setOrders] = useState([]);

  const [summary, setSummary] = useState({});

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // Fetch Data
  const fetchOrders = async () => {

    try {

      setLoading(true);

      const data = await getOrders();

      if (data.success) {

        setOrders(data.data.orders);

        setSummary(data.data.summary);

      } else {

        setError(data.error.message);
      }

    } catch (err) {

      console.log(err);

      setError(err?.message || "Something went wrong");

    } finally {

      setLoading(false);
    }
  };

  // useEffect
  useEffect(() => {
  const loadOrders = async () => {
    await fetchOrders();
  };

  loadOrders();
}, []);

  // Loading State
  if (loading) {

    return (
      <div className="container">
        <h2>Loading Orders...</h2>
      </div>
    );
  }

  // Error State
  if (error) {

    return (
      <div className="container">

        <h2>{error}</h2>

        <button onClick={fetchOrders}>
          Retry
        </button>

      </div>
    );
  }

  return (
    <div className="container">

      <h1>
        Order Management Dashboard
      </h1>

      <SummaryCards summary={summary} />

      <OrdersTable orders={orders} />

    </div>
  );
}

export default App;