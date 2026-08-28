"use client";

import { useEffect, useMemo, useState } from "react";

type Customer = {
  name: string;
  mobile: string;
  address: string;
};

type StatusHistory = {
  id: number;
  status: string;
  changedAt: string;
};

type Order = {
  id: number;
  orderNumber: string;
  customerId: number;
  clothesType: string;
  quantity: number;
  pickupDate: string;
  deliveryDate: string;
  specialInstructions: string | null;
  paymentMethod: string;
  status: string;
  paymentStatus: string;
  pricePerItem: number;
  subtotal: number;
  deliveryCharge: number;
  totalAmount: number;
  createdAt: string;

  customer: Customer;

  statusHistory: StatusHistory[];
};

const statuses = [
  "PENDING",
  "PICKUP",
  "CLEANING",
  "READY",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
];

const statusLabels: Record<string, string> = {
  PENDING: "Pending",
  PICKUP: "Pickup",
  CLEANING: "Cleaning",
  READY: "Ready",
  OUT_FOR_DELIVERY: "Out for Delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [selectedStatus, setSelectedStatus] =
    useState("ALL");

  const [updatingOrder, setUpdatingOrder] =
    useState<string | null>(null);

  const [error, setError] = useState("");

  async function loadOrders() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "/api/admin/orders",
        {
          method: "GET",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.error ||
            "Failed to load orders."
        );
        return;
      }

      setOrders(data.orders || []);
    } catch (error) {
      console.error(
        "LOAD ADMIN ORDERS ERROR:",
        error
      );

      setError(
        "Could not connect to the server."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function updateStatus(
    orderNumber: string,
    status: string
  ) {
    try {
      setUpdatingOrder(orderNumber);
      setError("");

      const response = await fetch(
        "/api/track",
        {
          method: "PATCH",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            orderNumber,
            status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.error ||
            "Failed to update order status."
        );

        return;
      }

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order.orderNumber === orderNumber
            ? {
                ...order,
                status,
              }
            : order
        )
      );

      await loadOrders();
    } catch (error) {
      console.error(
        "UPDATE STATUS ERROR:",
        error
      );

      setError(
        "Could not update order status."
      );
    } finally {
      setUpdatingOrder(null);
    }
  }

  const filteredOrders = useMemo(() => {
    const searchValue =
      search.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesSearch =
        !searchValue ||
        order.orderNumber
          .toLowerCase()
          .includes(searchValue) ||
        order.customer.name
          .toLowerCase()
          .includes(searchValue) ||
        order.customer.mobile
          .toLowerCase()
          .includes(searchValue);

      const matchesStatus =
        selectedStatus === "ALL" ||
        order.status === selectedStatus;

      return (
        matchesSearch &&
        matchesStatus
      );
    });
  }, [
    orders,
    search,
    selectedStatus,
  ]);

  function formatDate(date: string) {
    if (!date) {
      return "N/A";
    }

    const value = new Date(date);

    if (
      Number.isNaN(value.getTime())
    ) {
      return "N/A";
    }

    return value.toLocaleString();
  }

  function formatAmount(
    amount: number
  ) {
    return `Rs. ${Number(
      amount || 0
    ).toLocaleString()}`;
  }

  function getStatusLabel(
    status: string
  ) {
    return (
      statusLabels[status] ||
      status.replaceAll("_", " ")
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">

      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">

          <div>
            <h1 className="text-2xl font-bold text-blue-700">
              Crystal Clean
            </h1>

            <p className="text-sm text-gray-500">
              Admin Order Management
            </p>
          </div>

          <div className="flex gap-3">

            <a
              href="/admin"
              className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold hover:bg-gray-50"
            >
              Dashboard
            </a>

            <a
              href="/"
              className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold hover:bg-gray-50"
            >
              Website
            </a>

          </div>

        </div>
      </header>

      <section className="px-5 py-8">

        <div className="mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-6">

            <h2 className="text-3xl font-bold">
              Orders
            </h2>

            <p className="mt-1 text-gray-500">
              Manage customer orders and
              update their status.
            </p>

          </div>

          {/* Stats */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <StatCard
              label="Total Orders"
              value={orders.length}
            />

            <StatCard
              label="Pending"
              value={
                orders.filter(
                  (order) =>
                    order.status ===
                    "PENDING"
                ).length
              }
            />

            <StatCard
              label="Cleaning"
              value={
                orders.filter(
                  (order) =>
                    order.status ===
                    "CLEANING"
                ).length
              }
            />

            <StatCard
              label="Delivered"
              value={
                orders.filter(
                  (order) =>
                    order.status ===
                    "DELIVERED"
                ).length
              }
            />

          </div>

          {/* Filters */}
          <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">

            <div className="grid gap-4 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Search
                </label>

                <input
                  type="text"
                  value={search}
                  onChange={(event) =>
                    setSearch(
                      event.target.value
                    )
                  }
                  placeholder="Order ID, customer name or mobile..."
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Filter by Status
                </label>

                <select
                  value={selectedStatus}
                  onChange={(event) =>
                    setSelectedStatus(
                      event.target.value
                    )
                  }
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="ALL">
                    All Statuses
                  </option>

                  {statuses.map(
                    (status) => (
                      <option
                        key={status}
                        value={status}
                      >
                        {getStatusLabel(
                          status
                        )}
                      </option>
                    )
                  )}
                </select>
              </div>

            </div>

          </div>

          {/* Error */}
          {error && (
            <div className="mb-6 rounded-xl bg-red-50 p-4 font-medium text-red-700">
              {error}
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
              <p className="font-semibold">
                Loading orders...
              </p>
            </div>
          )}

          {/* Empty */}
          {!loading &&
            filteredOrders.length === 0 && (
              <div className="rounded-2xl bg-white p-10 text-center shadow-sm">

                <h3 className="text-xl font-bold">
                  No orders found
                </h3>

                <p className="mt-2 text-gray-500">
                  Try changing your search
                  or status filter.
                </p>

              </div>
            )}

          {/* Orders */}
          {!loading &&
            filteredOrders.length > 0 && (
              <div className="space-y-5">

                {filteredOrders.map(
                  (order) => (
                    <div
                      key={order.id}
                      className="rounded-2xl bg-white p-6 shadow-sm"
                    >

                      {/* Top */}
                      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                            Order ID
                          </p>

                          <h3 className="mt-1 text-xl font-bold text-blue-700">
                            {order.orderNumber}
                          </h3>

                          <p className="mt-1 text-sm text-gray-500">
                            Created{" "}
                            {formatDate(
                              order.createdAt
                            )}
                          </p>
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">

                          <span className="rounded-full bg-blue-50 px-4 py-2 text-center text-sm font-bold text-blue-700">
                            {getStatusLabel(
                              order.status
                            )}
                          </span>

                          <select
                            value={
                              order.status
                            }
                            disabled={
                              updatingOrder ===
                              order.orderNumber
                            }
                            onChange={(
                              event
                            ) =>
                              updateStatus(
                                order.orderNumber,
                                event.target.value
                              )
                            }
                            className="rounded-xl border border-gray-300 px-3 py-2 text-sm font-semibold outline-none focus:border-blue-600 disabled:opacity-50"
                          >
                            {statuses.map(
                              (status) => (
                                <option
                                  key={
                                    status
                                  }
                                  value={
                                    status
                                  }
                                >
                                  {getStatusLabel(
                                    status
                                  )}
                                </option>
                              )
                            )}
                          </select>

                        </div>

                      </div>

                      <div className="my-6 border-t" />

                      {/* Details */}
                      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                        <Info
                          label="Customer"
                          value={
                            order.customer
                              .name
                          }
                        />

                        <Info
                          label="Mobile"
                          value={
                            order.customer
                              .mobile
                          }
                        />

                        <Info
                          label="Clothes"
                          value={
                            order.clothesType
                          }
                        />

                        <Info
                          label="Quantity"
                          value={String(
                            order.quantity
                          )}
                        />

                        <Info
                          label="Payment"
                          value={
                            order.paymentMethod
                          }
                        />

                        <Info
                          label="Payment Status"
                          value={
                            order.paymentStatus
                          }
                        />

                        <Info
                          label="Total"
                          value={formatAmount(
                            order.totalAmount
                          )}
                        />

                        <Info
                          label="Delivery"
                          value={formatDate(
                            order.deliveryDate
                          )}
                        />

                      </div>

                      {/* Address */}
                      <div className="mt-6 rounded-xl bg-gray-50 p-4">

                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                          Customer Address
                        </p>

                        <p className="mt-1 font-medium">
                          {
                            order.customer
                              .address
                          }
                        </p>

                      </div>

                    </div>
                  )
                )}

              </div>
            )}

        </div>

      </section>

    </main>
  );
}

function StatCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">

      <p className="text-sm font-medium text-gray-500">
        {label}
      </p>

      <p className="mt-2 text-3xl font-bold text-gray-900">
        {value}
      </p>

    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>

      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p className="mt-1 font-semibold text-gray-900">
        {value || "N/A"}
      </p>

    </div>
  );
}