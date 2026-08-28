"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

type StatusHistory = {
  status: string;
  changedAt: string;
};

type Order = {
  orderNumber: string;
  clothesType: string;
  quantity: number;
  pricePerItem: number;
  totalAmount: number;
  pickupDate: string;
  deliveryDate: string;
  specialInstructions: string | null;
  paymentMethod: string;
  paymentStatus: string;
  status: string;

  customer: {
    name: string;
    mobile: string;
    address: string;
  };

  statusHistory: StatusHistory[];
};

const statuses = [
  "PENDING",
  "PICKUP",
  "CLEANING",
  "READY",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

const statusLabels: Record<string, string> = {
  PENDING: "Order Placed",
  PICKUP: "Pickup",
  CLEANING: "Cleaning",
  READY: "Ready",
  OUT_FOR_DELIVERY: "Out for Delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [mobile, setMobile] = useState("");

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function trackOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setOrder(null);

    const cleanOrderNumber = orderNumber.trim();
    const cleanMobile = mobile.trim();

    if (!cleanOrderNumber || !cleanMobile) {
      setError("Please enter your Order ID and mobile number.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/track", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderNumber: cleanOrderNumber,
          mobile: cleanMobile,
        }),
      });

      const responseText = await response.text();

      let data: {
        error?: string;
        order?: Order;
      } = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch (parseError) {
        console.error("TRACK API INVALID JSON:", responseText);
        console.error(parseError);

        setError("The server returned an invalid response.");
        return;
      }

      if (!response.ok) {
        setError(data.error || "Unable to find your order.");
        return;
      }

      if (!data.order) {
        setError("Order information was not returned by the server.");
        return;
      }

      setOrder(data.order);
    } catch (error) {
      console.error("TRACK ORDER ERROR:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Could not connect to the server."
      );
    } finally {
      setLoading(false);
    }
  }

  function formatDate(date: string) {
    if (!date) {
      return "N/A";
    }

    const value = new Date(date);

    if (Number.isNaN(value.getTime())) {
      return "N/A";
    }

    return value.toLocaleString();
  }

  function formatAmount(amount: number) {
    return `Rs. ${Number(amount || 0).toLocaleString()}`;
  }

  function getStatusLabel(status: string) {
    return statusLabels[status] || status.replaceAll("_", " ");
  }

  function getHistory() {
    if (!order) {
      return [];
    }

    if (!order.statusHistory || order.statusHistory.length === 0) {
      return [
        {
          status: order.status,
          changedAt: new Date().toISOString(),
        },
      ];
    }

    return order.statusHistory;
  }

  function getCurrentStatusIndex() {
    if (!order) {
      return -1;
    }

    return statuses.indexOf(order.status);
  }

  const currentStatusIndex = getCurrentStatusIndex();

  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">

      {/* ================= HEADER ================= */}

      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">

          <Link
            href="/"
            className="text-2xl font-bold text-blue-700"
          >
            Crystal Clean
          </Link>

          <div className="flex items-center gap-3">

            <Link
              href="/"
              className="hidden rounded-xl px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100 sm:block"
            >
              Home
            </Link>

            <Link
              href="/book-pickup"
              className="rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Book Pickup
            </Link>

          </div>
        </div>
      </header>


      {/* ================= MAIN ================= */}

      <section className="px-5 py-10 sm:py-14">

        <div className="mx-auto max-w-6xl">

          {/* ================= HEADING ================= */}

          <div className="mb-8 text-center">

            <p className="text-sm font-bold uppercase tracking-wider text-blue-700">
              Crystal Clean
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
              Track Your Order
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-gray-600">
              Enter your Order ID and mobile number to see
              the current progress of your laundry order.
            </p>

          </div>


          {/* ================= SEARCH FORM ================= */}

          <div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-sm">

            <form
              onSubmit={trackOrder}
              className="space-y-5"
            >

              {/* ORDER ID */}

              <div>

                <label
                  htmlFor="orderNumber"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Order ID
                </label>

                <input
                  id="orderNumber"
                  type="text"
                  value={orderNumber}
                  onChange={(event) =>
                    setOrderNumber(event.target.value)
                  }
                  placeholder="Example: CC1001"
                  autoComplete="off"
                  required
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-black placeholder:text-gray-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />

              </div>


              {/* MOBILE */}

              <div>

                <label
                  htmlFor="mobile"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Mobile Number
                </label>

                <input
                  id="mobile"
                  type="tel"
                  value={mobile}
                  onChange={(event) =>
                    setMobile(event.target.value)
                  }
                  placeholder="Enter registered mobile number"
                  autoComplete="tel"
                  required
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-black placeholder:text-gray-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />

                <p className="mt-2 text-xs text-gray-500">
                  Enter the same mobile number used when booking.
                </p>

              </div>


              {/* ERROR */}

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                  {error}
                </div>
              )}


              {/* BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Tracking..." : "Track Order"}
              </button>

            </form>

          </div>


          {/* ================= ORDER RESULT ================= */}

          {order && (
            <div className="mt-8 space-y-6">


              {/* ================= ORDER HEADER ================= */}

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                  <div>

                    <p className="text-sm text-gray-500">
                      Order ID
                    </p>

                    <h2 className="mt-1 text-2xl font-bold text-blue-700">
                      {order.orderNumber}
                    </h2>

                  </div>


                  <div className="w-fit rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">

                    {getStatusLabel(order.status)}

                  </div>

                </div>

              </div>


              {/* ================= STATUS OVERVIEW ================= */}

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <h2 className="text-xl font-bold text-gray-900">
                  Order Status
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Current progress of your order.
                </p>


                <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">

                  {statuses.map((status, index) => {

                    const completed =
                      currentStatusIndex >= index;

                    const current =
                      order.status === status;

                    return (
                      <div
                        key={status}
                        className="text-center"
                      >

                        <div
                          className={`mx-auto flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold ${
                            completed
                              ? "bg-blue-700 text-white"
                              : "bg-gray-200 text-gray-500"
                          }`}
                        >
                          {completed ? "✓" : index + 1}
                        </div>

                        <p
                          className={`mt-2 text-xs font-semibold ${
                            current
                              ? "text-blue-700"
                              : completed
                              ? "text-gray-700"
                              : "text-gray-400"
                          }`}
                        >
                          {getStatusLabel(status)}
                        </p>

                      </div>
                    );

                  })}

                </div>

              </div>


              {/* ================= STATUS TIMELINE ================= */}

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <h2 className="text-xl font-bold text-gray-900">
                  Order Progress
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Track every status update for your order.
                </p>


                <div className="mt-8">

                  {getHistory().map((history, index) => {

                    const historyList = getHistory();

                    const isLast =
                      index === historyList.length - 1;

                    return (
                      <div
                        key={`${history.status}-${history.changedAt}-${index}`}
                        className="relative flex gap-4"
                      >

                        {/* VERTICAL LINE */}

                        {!isLast && (
                          <div className="absolute left-4 top-8 h-full w-0.5 bg-blue-200" />
                        )}


                        {/* STATUS CIRCLE */}

                        <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-700 text-sm font-bold text-white">
                          ✓
                        </div>


                        {/* STATUS CONTENT */}

                        <div className="pb-8">

                          <p className="font-bold text-gray-900">
                            {getStatusLabel(history.status)}
                          </p>

                          <p className="mt-1 text-sm text-gray-500">
                            {formatDate(history.changedAt)}
                          </p>

                        </div>

                      </div>
                    );

                  })}

                </div>

              </div>


              {/* ================= CUSTOMER + ORDER ================= */}

              <div className="grid gap-6 lg:grid-cols-2">


                {/* CUSTOMER */}

                <div className="rounded-2xl bg-white p-6 shadow-sm">

                  <h2 className="text-xl font-bold text-gray-900">
                    Customer
                  </h2>

                  <div className="mt-5 space-y-4">

                    <InfoRow
                      label="Name"
                      value={order.customer.name}
                    />

                    <InfoRow
                      label="Mobile"
                      value={order.customer.mobile}
                    />

                    <InfoRow
                      label="Address"
                      value={order.customer.address}
                    />

                  </div>

                </div>


                {/* ORDER DETAILS */}

                <div className="rounded-2xl bg-white p-6 shadow-sm">

                  <h2 className="text-xl font-bold text-gray-900">
                    Order Details
                  </h2>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">

                    <InfoRow
                      label="Clothes"
                      value={order.clothesType}
                    />

                    <InfoRow
                      label="Quantity"
                      value={String(order.quantity)}
                    />

                    <InfoRow
                      label="Price / Item"
                      value={formatAmount(order.pricePerItem)}
                    />

                    <InfoRow
                      label="Total Amount"
                      value={formatAmount(order.totalAmount)}
                    />

                    <InfoRow
                      label="Payment"
                      value={order.paymentMethod}
                    />

                    <InfoRow
                      label="Payment Status"
                      value={order.paymentStatus}
                    />

                  </div>

                </div>

              </div>


              {/* ================= SCHEDULE ================= */}

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <h2 className="text-xl font-bold text-gray-900">
                  Schedule
                </h2>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">


                  {/* PICKUP */}

                  <div className="rounded-xl bg-blue-50 p-5">

                    <p className="text-sm font-semibold text-blue-700">
                      Pickup
                    </p>

                    <p className="mt-2 font-bold text-gray-900">
                      {formatDate(order.pickupDate)}
                    </p>

                  </div>


                  {/* DELIVERY */}

                  <div className="rounded-xl bg-green-50 p-5">

                    <p className="text-sm font-semibold text-green-700">
                      Delivery
                    </p>

                    <p className="mt-2 font-bold text-gray-900">
                      {formatDate(order.deliveryDate)}
                    </p>

                  </div>

                </div>

              </div>


              {/* ================= SPECIAL INSTRUCTIONS ================= */}

              {order.specialInstructions && (
                <div className="rounded-2xl bg-white p-6 shadow-sm">

                  <h2 className="text-xl font-bold text-gray-900">
                    Special Instructions
                  </h2>

                  <div className="mt-4 rounded-xl bg-gray-50 p-4 text-sm text-gray-700">
                    {order.specialInstructions}
                  </div>

                </div>
              )}


              {/* ================= BOOK AGAIN ================= */}

              <div className="text-center">

                <Link
                  href="/book-pickup"
                  className="inline-block rounded-xl bg-blue-700 px-7 py-3 font-bold text-white hover:bg-blue-800"
                >
                  Book Another Pickup →
                </Link>

              </div>

            </div>
          )}

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="border-t bg-white px-5 py-8">

        <div className="mx-auto max-w-6xl text-center">

          <p className="font-bold text-blue-700">
            Crystal Clean
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Professional laundry & dry cleaning service.
          </p>

          <p className="mt-3 text-xs text-gray-400">
            © 2026 Crystal Clean Dry Cleaners
          </p>

        </div>

      </footer>

    </main>
  );
}


/* ================= INFO ROW ================= */

function InfoRow({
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
        {value || "N/A"}
      </p>

    </div>
  );
}