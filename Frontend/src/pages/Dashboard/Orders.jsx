import { useCallback, useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { API } from "../../config/api";
import { apiFetch } from "../../services/api";
import { useAuth } from "../../context/useAuth";
import { useToast } from "../../context/useToast";
import { OrderCardSkeleton } from "../../components/Skeleton";
import { Empty, Icon } from "../../components/UI";
import { money } from "../../components/format";
import DashboardLayout from "../../components/DashboardLayout";
import StaffFilters from "./StaffFilters";

function Ticket({ order, refresh }) {
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const pending = order.status === "pending";
  async function advance() {
    setSaving(true);
    try {
      await apiFetch("/api/orders/" + order._id, {
        method: "PATCH", body: JSON.stringify({ status: pending ? "preparing" : "completed" }),
      });
      toast.success("Order #" + order.orderNumber + (pending ? " is in preparation." : " completed."));
      await refresh();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <article className={"paper ticket " + order.status}>
      <header className="split">
        <h2>#{order.orderNumber}</h2>
        <span className="staff-tag">{pending ? "Pending" : "Preparing"}</span>
      </header>
      <div className="split customer">
        <strong>{order.customerName || "Guest"}</strong>
        <small><Icon name="clock" size={15} />{new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</small>
      </div>
      <ul>
        {order.items.map(item => (
          <li key={item._id}>
            <strong>{item.quantity}×</strong>
            <span>{item.name}</span>
            <span>{money(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <div className="split ticket-total"><span>Total</span><strong>{money(order.totalPrice)}</strong></div>
      <button className="btn" disabled={saving} onClick={advance}>
        {saving ? "Updating…" : pending ? "Start preparing" : "Mark completed"}
        <Icon name={pending ? "arrow" : "check"} size={18} />
      </button>
    </article>
  );
}

export default function Orders() {
  const { user } = useAuth();
  const restaurantId = user.id;
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");
  const [live, setLive] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState("all");
  const latest = useRef(null);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    latest.current?.abort();
    const request = new AbortController();
    latest.current = request;
    try {
      const data = await apiFetch("/api/orders/" + restaurantId, { signal: request.signal });
      if (!request.signal.aborted) {
        const active = data.filter(order => order.status !== "completed");
        setOrders(active);
        if (!active.length) setFilter("all");
        setError("");
      }
    } catch (err) {
      if (!request.signal.aborted) setError(err.message);
    } finally {
      if (!request.signal.aborted) setRefreshing(false);
    }
  }, [restaurantId]);

  useEffect(() => {
    const socket = io(API, { transports: ["websocket"], withCredentials: true });
    socket.on("connect", () => {
      socket.emit("join_restaurant", restaurantId);
      setLive(true);
      refresh();
    });
    socket.on("disconnect", () => setLive(false));
    socket.on("new_order", refresh);
    // Also load the queue if the live feed is unavailable.
    const initial = setTimeout(refresh, 0);
    return () => {
      clearTimeout(initial);
      latest.current?.abort();
      socket.disconnect();
    };
  }, [restaurantId, refresh]);

  const pending = orders?.filter(order => order.status === "pending").length;
  const filtered = filter === "all" ? orders : orders?.filter(order => order.status === filter);

  return (
    <DashboardLayout title="Kitchen orders" actions={
      <>
        <span role="status" className={live ? "staff-tag live" : "staff-tag"}>{live ? "Live updates" : "Connecting…"}</span>
        <button className="pill" onClick={refresh} disabled={refreshing}>
          <Icon name="refresh" size={17} />{refreshing ? "Refreshing…" : "Refresh"}
        </button>
      </>
    }>
      {error && <p className="notice" role="alert">Couldn’t refresh orders. {error}</p>}
      {orders?.length > 0 && (
        <>
          <StaffFilters label="Filter orders" value={filter} onChange={setFilter} options={[
            { id: "all", label: "All", count: orders.length },
            { id: "pending", label: "Pending", count: pending },
            { id: "preparing", label: "Preparing", count: orders.length - pending },
          ]} />
          <p className="sr-only" role="status">{pending} pending, {orders.length - pending} in preparation.</p>
        </>
      )}
      {orders?.length === 0 && !error ? (
        <Empty title="No active orders" picture={1}>
          <p>{live ? "New orders will appear here automatically." : "Refresh to check for orders while the live feed connects."}</p>
        </Empty>
      ) : orders?.length > 0 && !filtered.length ? (
        <Empty title={filter === "pending" ? "No pending orders" : "No orders in preparation"}>
          <button className="text-link" onClick={() => setFilter("all")}>Show all orders</button>
        </Empty>
      ) : (
        <section className="order-grid" aria-label="Active orders" aria-busy={refreshing}>
          {!orders && !error && [1, 2, 3].map(id => <OrderCardSkeleton key={id} />)}
          {filtered?.map(order => <Ticket key={order._id} order={order} refresh={refresh} />)}
        </section>
      )}
    </DashboardLayout>
  );
}
