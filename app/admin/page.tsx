"use client";

import { useEffect, useMemo, useState } from "react";

type Customer = {
  id: string;
  name: string;
  mobile: string;
  address: string;
};

type Order = {
  id: string;
  orderNumber: string;
  clothesType: string;
  quantity: number;
  totalAmount: number;
  pickupDate: string;
  deliveryDate: string;
  specialInstructions: string | null;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
  createdAt: string;
  customer: Customer;
};

const statuses = [
  "PENDING",
  "PICKUP",
  "WASHING",
  "READY",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED"
];

const statusLabels: Record<string, string> = {
  PENDING: "Pending",
  PICKUP: "Pickup",
  WASHING: "Washing",
  READY: "Ready",
  OUT_FOR_DELIVERY: "Out for Delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

const paymentStatuses = [
  "PENDING",
  "PAID",
  "FAILED",
];

const paymentMethods = [
  "CASH",
  "JAZZCASH",
  "EASYPAISA",
  "BANK_TRANSFER",
];

type EditForm = {
  name: string;
  mobile: string;
  address: string;
  clothesType: string;
  quantity: string;
  pickupDate: string;
  deliveryDate: string;
  paymentMethod: string;
  paymentStatus: string;
  specialInstructions: string;
};

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);

  const [loading, setLoading] = useState(true);

  const [updatingOrder, setUpdatingOrder] =
    useState<string | null>(null);

  const [savingEdit, setSavingEdit] =
    useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");

  const [selectedStatus, setSelectedStatus] =
    useState("ALL");

  const [selectedOrder, setSelectedOrder] =
    useState<Order | null>(null);

  const [editingOrder, setEditingOrder] =
    useState<Order | null>(null);

  const [editForm, setEditForm] =
    useState<EditForm>({
      name: "",
      mobile: "",
      address: "",
      clothesType: "",
      quantity: "",
      pickupDate: "",
      deliveryDate: "",
      paymentMethod: "",
      paymentStatus: "",
      specialInstructions: "",
    });

  // ==========================================
  // LOAD ORDERS
  // ==========================================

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

  // ==========================================
  // UPDATE STATUS
  // ==========================================

  async function updateStatus(
    orderId: string,
    status: string
  ) {
    try {
      setUpdatingOrder(orderId);
      setError("");
      setSuccess("");

      const response = await fetch(
        "/api/admin/orders/status",
        {
          method: "PATCH",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            orderId,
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
          order.id === orderId
            ? {
                ...order,
                status,
              }
            : order
        )
      );

      setSelectedOrder((currentOrder) =>
        currentOrder &&
        currentOrder.id === orderId
          ? {
              ...currentOrder,
              status,
            }
          : currentOrder
      );

      setEditingOrder((currentOrder) =>
        currentOrder &&
        currentOrder.id === orderId
          ? {
              ...currentOrder,
              status,
            }
          : currentOrder
      );

      setSuccess(
        "Order status updated successfully."
      );
    } catch (error) {
      console.error(
        "UPDATE STATUS ERROR:",
        error
      );

      setError(
        "Could not update the order status."
      );
    } finally {
      setUpdatingOrder(null);
    }
  }

  // ==========================================
  // OPEN EDIT MODAL
  // ==========================================

  function openEditOrder(order: Order) {
    setEditingOrder(order);
    setError("");
    setSuccess("");

    setEditForm({
      name: order.customer.name || "",
      mobile: order.customer.mobile || "",
      address: order.customer.address || "",
      clothesType: order.clothesType || "",
      quantity: String(
        order.quantity || 1
      ),
      pickupDate: toDateTimeLocal(
        order.pickupDate
      ),
      deliveryDate: toDateTimeLocal(
        order.deliveryDate
      ),
      paymentMethod:
        order.paymentMethod || "",
      paymentStatus:
        order.paymentStatus || "",
      specialInstructions:
        order.specialInstructions || "",
    });
  }

  // ==========================================
  // DATE FORMAT
  // ==========================================

  function toDateTimeLocal(
    date: string
  ) {
    if (!date) return "";

    const value = new Date(date);

    if (Number.isNaN(value.getTime())) {
      return "";
    }

    const offset =
      value.getTimezoneOffset();

    const localDate = new Date(
      value.getTime() -
        offset * 60 * 1000
    );

    return localDate
      .toISOString()
      .slice(0, 16);
  }

  // ==========================================
  // EDIT FORM CHANGE
  // ==========================================

  function updateEditField(
    field: keyof EditForm,
    value: string
  ) {
    setEditForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  // ==========================================
  // SAVE EDIT
  // ==========================================

  async function saveEdit() {
    if (!editingOrder) return;

    setSavingEdit(true);
    setError("");
    setSuccess("");

    try {
      if (
        !editForm.name.trim() ||
        !editForm.mobile.trim() ||
        !editForm.address.trim()
      ) {
        setError(
          "Customer name, mobile and address are required."
        );
        return;
      }

      const quantity =
        Number(editForm.quantity);

      if (
        !Number.isInteger(quantity) ||
        quantity <= 0
      ) {
        setError(
          "Quantity must be a valid number greater than zero."
        );
        return;
      }

      const response = await fetch(
        "/api/admin/orders/edit",
        {
          method: "PATCH",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            orderId: editingOrder.id,

            customer: {
              name: editForm.name.trim(),
              mobile:
                editForm.mobile.trim(),
              address:
                editForm.address.trim(),
            },

            clothesType:
              editForm.clothesType.trim(),

            quantity,

            pickupDate:
              editForm.pickupDate,

            deliveryDate:
              editForm.deliveryDate,

            paymentMethod:
              editForm.paymentMethod,

            paymentStatus:
              editForm.paymentStatus,

            specialInstructions:
              editForm.specialInstructions.trim() ||
              null,
          }),
        }
      );

      const responseText =
        await response.text();

      let data;

      try {
        data = JSON.parse(
          responseText
        );
      } catch {
        console.error(
          "EDIT ORDER SERVER RESPONSE:",
          responseText
        );

        setError(
          "The server returned an unexpected response."
        );

        return;
      }

      if (!response.ok) {
        setError(
          data.error ||
            "Failed to update order."
        );

        return;
      }

      const updatedOrder =
        data.order;

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order.id === editingOrder.id
            ? updatedOrder
            : order
        )
      );

      setSelectedOrder((currentOrder) =>
        currentOrder &&
        currentOrder.id ===
          editingOrder.id
          ? updatedOrder
          : currentOrder
      );

      setEditingOrder(null);

      setSuccess(
        "Order updated successfully."
      );
    } catch (error) {
      console.error(
        "SAVE EDIT ERROR:",
        error
      );

      setError(
        "Could not update the order."
      );
    } finally {
      setSavingEdit(false);
    }
  }

  // ==========================================
  // LOGOUT
  // ==========================================

  async function logout() {
    try {
      await fetch(
        "/api/admin/logout",
        {
          method: "POST",
        }
      );
    } finally {
      window.location.href =
        "/admin/login";
    }
  }

  // ==========================================
  // FILTER
  // ==========================================

  const filteredOrders = useMemo(() => {
    const searchText =
      search.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesSearch =
        !searchText ||
        order.orderNumber
          .toLowerCase()
          .includes(searchText) ||
        order.customer.name
          .toLowerCase()
          .includes(searchText) ||
        order.customer.mobile
          .toLowerCase()
          .includes(searchText);

      const matchesStatus =
        selectedStatus === "ALL" ||
        order.status ===
          selectedStatus;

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

  // ==========================================
  // STATISTICS
  // ==========================================

  const stats = useMemo(() => {
    return {
      total: orders.length,

      pending: orders.filter(
        (order) =>
          order.status === "PENDING"
      ).length,

      washing: orders.filter(
        (order) =>
          order.status === "WASHING"
      ).length,

      ready: orders.filter(
        (order) =>
          order.status === "READY"
      ).length,

      delivery: orders.filter(
        (order) =>
          order.status ===
          "OUT_FOR_DELIVERY"
      ).length,

      delivered: orders.filter(
        (order) =>
          order.status === "DELIVERED"
      ).length,
    };
  }, [orders]);

  // ==========================================
  // FORMAT DATE
  // ==========================================

  function formatDate(date: string) {
    if (!date) return "N/A";

    const value = new Date(date);

    if (
      Number.isNaN(
        value.getTime()
      )
    ) {
      return "N/A";
    }

    return value.toLocaleString();
  }

  // ==========================================
  // FORMAT AMOUNT
  // ==========================================

  function formatAmount(
    amount: number
  ) {
    return `Rs. ${Number(
      amount || 0
    ).toLocaleString()}`;
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">

      {/* HEADER */}

      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">

          <div>
            <h1 className="text-2xl font-bold text-blue-700">
              Crystal Clean
            </h1>

            <p className="text-sm text-gray-500">
              Admin Dashboard
            </p>
          </div>

          <button
            type="button"
            onClick={logout}
            className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            Logout
          </button>

        </div>
      </header>

      {/* MAIN */}

      <section className="px-5 py-8">

        <div className="mx-auto max-w-7xl">

          {/* HEADING */}

          <div className="mb-8">

            <h2 className="text-3xl font-bold">
              Orders
            </h2>

            <p className="mt-1 text-gray-500">
              Manage Crystal Clean customer
              orders.
            </p>

          </div>

          {/* SUCCESS */}

          {success && (
            <div className="mb-6 rounded-xl bg-green-50 p-4 text-sm font-medium text-green-700">
              {success}
            </div>
          )}

          {/* ERROR */}

          {error && (
            <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* STATISTICS */}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

            <StatCard
              title="Total"
              value={stats.total}
            />

            <StatCard
              title="Pending"
              value={stats.pending}
            />

            <StatCard
              title="Washing"
              value={stats.washing}
            />

            <StatCard
              title="Ready"
              value={stats.ready}
            />

            <StatCard
              title="Out for Delivery"
              value={stats.delivery}
            />

            <StatCard
              title="Delivered"
              value={stats.delivered}
            />

          </div>

          {/* FILTERS */}

          <div className="mt-8 rounded-2xl bg-white p-5 shadow-sm">

            <div className="grid gap-4 md:grid-cols-[1fr_220px_auto]">

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value
                  )
                }
                placeholder="Search Order ID, customer or mobile..."
                className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />

              <select
                value={
                  selectedStatus
                }
                onChange={(event) =>
                  setSelectedStatus(
                    event.target.value
                  )
                }
                className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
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
                      {
                        statusLabels[
                          status
                        ]
                      }
                    </option>
                  )
                )}

              </select>

              <button
                type="button"
                onClick={loadOrders}
                className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
              >
                Refresh
              </button>

            </div>

          </div>

          {/* ORDERS */}

          <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm">

            <div className="border-b px-5 py-5">

              <h3 className="text-xl font-bold">
                All Orders
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Showing{" "}
                {filteredOrders.length}{" "}
                of {orders.length} orders
              </p>

            </div>

            {loading ? (

              <div className="p-10 text-center text-gray-500">
                Loading orders...
              </div>

            ) : filteredOrders.length === 0 ? (

              <div className="p-10 text-center text-gray-500">
                No orders found.
              </div>

            ) : (

              <div className="divide-y">

                {filteredOrders.map(
                  (order) => (

                    <div
                      key={order.id}
                      className="p-5"
                    >

                      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr_1fr_1fr_auto] lg:items-center">

                        {/* ORDER */}

                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Order ID
                          </p>

                          <p className="mt-1 text-lg font-bold text-blue-700">
                            {order.orderNumber}
                          </p>

                          <p className="mt-1 text-sm text-gray-500">
                            {formatDate(
                              order.createdAt
                            )}
                          </p>
                        </div>

                        {/* CUSTOMER */}

                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Customer
                          </p>

                          <p className="mt-1 font-semibold">
                            {order.customer.name}
                          </p>

                          <p className="text-sm text-gray-500">
                            {order.customer.mobile}
                          </p>
                        </div>

                        {/* ORDER INFO */}

                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Order
                          </p>

                          <p className="mt-1 font-semibold">
                            {order.clothesType}
                          </p>

                          <p className="text-sm text-gray-500">
                            {order.quantity}{" "}
                            item(s)
                          </p>
                        </div>

                        {/* STATUS */}

                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Status
                          </p>

                          <select
                            value={
                              order.status
                            }
                            disabled={
                              updatingOrder ===
                              order.id
                            }
                            onChange={(
                              event
                            ) =>
                              updateStatus(
                                order.id,
                                event
                                  .target
                                  .value
                              )
                            }
                            className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold outline-none focus:border-blue-600 disabled:opacity-60"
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
                                  {
                                    statusLabels[
                                      status
                                    ]
                                  }
                                </option>

                              )
                            )}

                          </select>

                        </div>

                        {/* ACTIONS */}

                        <div className="flex gap-2 lg:flex-col">

                          <button
                            type="button"
                            onClick={() =>
                              setSelectedOrder(
                                order
                              )
                            }
                            className="flex-1 rounded-xl border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
                          >
                            View
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              openEditOrder(
                                order
                              )
                            }
                            className="flex-1 rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                          >
                            Edit
                          </button>

                        </div>

                      </div>

                    </div>

                  )
                )}

              </div>

            )}

          </div>

        </div>

      </section>

      {/* VIEW DETAILS MODAL */}

      {selectedOrder && (

        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-5">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b p-5">

              <div>

                <p className="text-sm text-gray-500">
                  Order
                </p>

                <h3 className="text-2xl font-bold text-blue-700">
                  {selectedOrder.orderNumber}
                </h3>

              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedOrder(null)
                }
                className="rounded-lg px-3 py-2 text-xl text-gray-500 hover:bg-gray-100"
              >
                ×
              </button>

            </div>

            <div className="space-y-6 p-6">

              <div>

                <h4 className="font-bold">
                  Customer
                </h4>

                <div className="mt-3 rounded-xl bg-gray-50 p-4">

                  <p>
                    <strong>
                      Name:
                    </strong>{" "}
                    {
                      selectedOrder
                        .customer
                        .name
                    }
                  </p>

                  <p className="mt-1">
                    <strong>
                      Mobile:
                    </strong>{" "}
                    {
                      selectedOrder
                        .customer
                        .mobile
                    }
                  </p>

                  <p className="mt-1">
                    <strong>
                      Address:
                    </strong>{" "}
                    {
                      selectedOrder
                        .customer
                        .address
                    }
                  </p>

                </div>

              </div>

              <div>

                <h4 className="font-bold">
                  Order Details
                </h4>

                <div className="mt-3 grid gap-4 rounded-xl bg-gray-50 p-4 sm:grid-cols-2">

                  <Detail
                    label="Clothes"
                    value={
                      selectedOrder.clothesType
                    }
                  />

                  <Detail
                    label="Quantity"
                    value={String(
                      selectedOrder.quantity
                    )}
                  />

                  <Detail
                    label="Total Amount"
                    value={formatAmount(
                      selectedOrder.totalAmount
                    )}
                  />

                  <Detail
                    label="Payment Method"
                    value={
                      selectedOrder.paymentMethod
                    }
                  />

                  <Detail
                    label="Payment Status"
                    value={
                      selectedOrder.paymentStatus
                    }
                  />

                  <Detail
                    label="Status"
                    value={
                      statusLabels[
                        selectedOrder.status
                      ] ||
                      selectedOrder.status
                    }
                  />

                  <Detail
                    label="Pickup"
                    value={formatDate(
                      selectedOrder.pickupDate
                    )}
                  />

                  <Detail
                    label="Delivery"
                    value={formatDate(
                      selectedOrder.deliveryDate
                    )}
                  />

                </div>

              </div>

              {selectedOrder.specialInstructions && (

                <div>

                  <h4 className="font-bold">
                    Special Instructions
                  </h4>

                  <div className="mt-3 rounded-xl bg-gray-50 p-4 text-sm text-gray-700">
                    {
                      selectedOrder.specialInstructions
                    }
                  </div>

                </div>

              )}

            </div>

          </div>

        </div>

      )}

      {/* EDIT MODAL */}

      {editingOrder && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5">

          <div className="max-h-[95vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            {/* EDIT HEADER */}

            <div className="flex items-center justify-between border-b p-5">

              <div>

                <p className="text-sm text-gray-500">
                  Editing Order
                </p>

                <h3 className="text-2xl font-bold text-blue-700">
                  {editingOrder.orderNumber}
                </h3>

              </div>

              <button
                type="button"
                onClick={() =>
                  setEditingOrder(null)
                }
                className="rounded-lg px-3 py-2 text-2xl text-gray-500 hover:bg-gray-100"
              >
                ×
              </button>

            </div>

            {/* FORM */}

            <div className="space-y-6 p-6">

              {/* CUSTOMER */}

              <div>

                <h4 className="text-lg font-bold">
                  Customer Information
                </h4>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">

                  <EditInput
                    label="Customer Name"
                    value={editForm.name}
                    onChange={(value) =>
                      updateEditField(
                        "name",
                        value
                      )
                    }
                  />

                  <EditInput
                    label="Mobile Number"
                    value={editForm.mobile}
                    onChange={(value) =>
                      updateEditField(
                        "mobile",
                        value
                      )
                    }
                  />

                </div>

                <div className="mt-4">

                  <EditTextarea
                    label="Address"
                    value={
                      editForm.address
                    }
                    onChange={(value) =>
                      updateEditField(
                        "address",
                        value
                      )
                    }
                  />

                </div>

              </div>

              {/* ORDER */}

              <div className="border-t pt-6">

                <h4 className="text-lg font-bold">
                  Order Information
                </h4>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">

                  <EditInput
                    label="Clothes Type"
                    value={
                      editForm.clothesType
                    }
                    onChange={(value) =>
                      updateEditField(
                        "clothesType",
                        value
                      )
                    }
                  />

                  <EditInput
                    label="Quantity"
                    type="number"
                    value={
                      editForm.quantity
                    }
                    onChange={(value) =>
                      updateEditField(
                        "quantity",
                        value
                      )
                    }
                  />

                  <EditInput
                    label="Pickup Date"
                    type="datetime-local"
                    value={
                      editForm.pickupDate
                    }
                    onChange={(value) =>
                      updateEditField(
                        "pickupDate",
                        value
                      )
                    }
                  />

                  <EditInput
                    label="Delivery Date"
                    type="datetime-local"
                    value={
                      editForm.deliveryDate
                    }
                    onChange={(value) =>
                      updateEditField(
                        "deliveryDate",
                        value
                      )
                    }
                  />

                </div>

              </div>

              {/* PAYMENT */}

              <div className="border-t pt-6">

                <h4 className="text-lg font-bold">
                  Payment
                </h4>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">

                  <EditSelect
                    label="Payment Method"
                    value={
                      editForm.paymentMethod
                    }
                    onChange={(value) =>
                      updateEditField(
                        "paymentMethod",
                        value
                      )
                    }
                    options={
                      paymentMethods
                    }
                  />

                  <EditSelect
                    label="Payment Status"
                    value={
                      editForm.paymentStatus
                    }
                    onChange={(value) =>
                      updateEditField(
                        "paymentStatus",
                        value
                      )
                    }
                    options={
                      paymentStatuses
                    }
                  />

                </div>

              </div>

              {/* INSTRUCTIONS */}

              <div className="border-t pt-6">

                <EditTextarea
                  label="Special Instructions"
                  value={
                    editForm.specialInstructions
                  }
                  onChange={(value) =>
                    updateEditField(
                      "specialInstructions",
                      value
                    )
                  }
                />

              </div>

              {/* BUTTONS */}

              <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={() =>
                    setEditingOrder(null)
                  }
                  disabled={
                    savingEdit
                  }
                  className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={saveEdit}
                  disabled={
                    savingEdit
                  }
                  className="rounded-xl bg-blue-700 px-7 py-3 font-bold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {savingEdit
                    ? "Saving..."
                    : "Save Changes"}
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}

// ==========================================
// STAT CARD
// ==========================================

function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">

      <p className="text-sm font-medium text-gray-500">
        {title}
      </p>

      <p className="mt-2 text-3xl font-bold text-gray-900">
        {value}
      </p>

    </div>
  );
}

// ==========================================
// DETAIL
// ==========================================

function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>

      <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p className="mt-1 font-semibold text-gray-900">
        {value}
      </p>

    </div>
  );
}

// ==========================================
// EDIT INPUT
// ==========================================

function EditInput({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      />

    </div>
  );
}

// ==========================================
// EDIT TEXTAREA
// ==========================================

function EditTextarea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <textarea
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
        rows={3}
        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      />

    </div>
  );
}

// ==========================================
// EDIT SELECT
// ==========================================

function EditSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <select
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      >

        {options.map(
          (option) => (
            <option
              key={option}
              value={option}
            >
              {option.replaceAll(
                "_",
                " "
              )}
            </option>
          )
        )}

      </select>

    </div>
  );
}