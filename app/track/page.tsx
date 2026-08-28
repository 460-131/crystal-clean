"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

type Order = {
  orderNumber: string;
  clothesType: string;
  quantity: number;
  pickupDate: string;
  deliveryDate: string;
  specialInstructions: string | null;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
  customer: {
    name: string;
  };
};

const statuses = [
  {
    key: "PENDING",
    title: "Order Received",
    description: "Your order has been received.",
    icon: "📋",
  },
  {
    key: "PICKUP",
    title: "Pickup",
    description: "Your clothes are being collected.",
    icon: "📍",
  },
  {
    key: "WASHING",
    title: "Washing / Dry Cleaning",
    description: "Your clothes are being cleaned.",
    icon: "🧺",
  },
  {
    key: "READY",
    title: "Ready",
    description: "Your clothes are clean and ready.",
    icon: "✨",
  },
  {
    key: "OUT_FOR_DELIVERY",
    title: "Out for Delivery",
    description: "Your clothes are on the way.",
    icon: "🚚",
  },
  {
    key: "DELIVERED",
    title: "Delivered",
    description: "Your order has been delivered.",
    icon: "✅",
  },
];

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [mobile, setMobile] = useState("");

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const cleanOrderNumber = orderNumber.trim();
    const cleanMobile = mobile.trim();

    if (!cleanOrderNumber) {
      setError("Please enter your Order ID.");
      return;
    }

    if (!cleanMobile) {
      setError("Please enter your mobile number.");
      return;
    }

    setLoading(true);
    setError("");
    setOrder(null);

    try {
      const response = await fetch(
        `/api/track?orderNumber=${encodeURIComponent(
          cleanOrderNumber
        )}&mobile=${encodeURIComponent(cleanMobile)}`
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.error ||
            "Order ID or mobile number is incorrect."
        );
        return;
      }

      setOrder(data.order);
    } catch (error) {
      console.error("TRACK ERROR:", error);

      setError(
        "Could not connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function getStatusIndex(status: string) {
    return statuses.findIndex(
      (item) => item.key === status
    );
  }

  function getStatusLabel(status: string) {
    const foundStatus = statuses.find(
      (item) => item.key === status
    );

    return foundStatus?.title || status;
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleString();
  }

  const currentStatusIndex = order
    ? getStatusIndex(order.status)
    : -1;

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link
            href="/"
            className="text-2xl font-bold text-blue-700"
          >
            Crystal Clean
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden text-sm font-medium text-gray-600 hover:text-blue-700 sm:block"
            >
              ← Home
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

      {/* Main */}
      <section className="px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl">

          {/* Heading */}
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-700">
              Crystal Clean
            </p>

            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
              Track Your Order
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-gray-600">
              Enter your Order ID and mobile number to see
              your current laundry order status.
            </p>
          </div>

          {/* Search Form */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 max-w-2xl rounded-2xl bg-white p-5 shadow-sm sm:p-6"
          >
            {/* Order ID */}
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
                placeholder="Example: CC-1754751234567"
                required
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Mobile */}
            <div className="mt-4">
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
                placeholder="03XX XXXXXXX"
                required
                autoComplete="tel"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />

              <p className="mt-2 text-xs text-gray-500">
                Enter the same mobile number used when booking
                your pickup.
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-5 w-full rounded-xl bg-blue-700 px-7 py-3 font-bold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Searching..." : "Track Order"}
            </button>
          </form>

          {/* Order Result */}
          {order && (
            <div className="mt-8 space-y-6">

              {/* Order Header */}
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                  <div>
                    <p className="text-sm text-gray-500">
                      Order ID
                    </p>

                    <p className="mt-1 text-2xl font-bold text-blue-700">
                      {order.orderNumber}
                    </p>
                  </div>

                  <div className="rounded-xl bg-blue-50 px-5 py-3 text-center">
                    <p className="text-xs font-medium text-gray-500">
                      Current Status
                    </p>

                    <p className="mt-1 font-bold text-blue-700">
                      {getStatusLabel(order.status)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Progress */}
              <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-bold">
                  Order Progress
                </h2>

                <div className="mt-7 space-y-5">
                  {statuses.map((status, index) => {
                    const completed =
                      currentStatusIndex >= index;

                    const current =
                      currentStatusIndex === index;

                    return (
                      <div
                        key={status.key}
                        className="flex items-start gap-4"
                      >
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg ${
                            completed
                              ? "bg-blue-700 text-white"
                              : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {status.icon}
                        </div>

                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">

                            <h3
                              className={`font-bold ${
                                completed
                                  ? "text-gray-900"
                                  : "text-gray-400"
                              }`}
                            >
                              {status.title}
                            </h3>

                            {current && (
                              <span className="mt-1 w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 sm:mt-0">
                                Current Status
                              </span>
                            )}
                          </div>

                          <p
                            className={`mt-1 text-sm ${
                              completed
                                ? "text-gray-600"
                                : "text-gray-400"
                            }`}
                          >
                            {status.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order Details */}
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold">
                  Order Details
                </h2>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">

                  {/* Customer */}
                  <div>
                    <p className="text-sm text-gray-500">
                      Customer
                    </p>

                    <p className="mt-1 font-semibold">
                      {order.customer.name}
                    </p>
                  </div>

                  {/* Clothes */}
                  <div>
                    <p className="text-sm text-gray-500">
                      Clothes
                    </p>

                    <p className="mt-1 font-semibold">
                      {order.clothesType}
                    </p>
                  </div>

                  {/* Quantity */}
                  <div>
                    <p className="text-sm text-gray-500">
                      Quantity
                    </p>

                    <p className="mt-1 font-semibold">
                      {order.quantity} item(s)
                    </p>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <p className="text-sm text-gray-500">
                      Payment Method
                    </p>

                    <p className="mt-1 font-semibold">
                      {order.paymentMethod}
                    </p>
                  </div>

                  {/* Payment Status */}
                  <div>
                    <p className="text-sm text-gray-500">
                      Payment Status
                    </p>

                    <p className="mt-1 font-semibold">
                      {order.paymentStatus}
                    </p>
                  </div>

                  {/* Pickup */}
                  <div>
                    <p className="text-sm text-gray-500">
                      Pickup
                    </p>

                    <p className="mt-1 font-semibold">
                      {formatDate(order.pickupDate)}
                    </p>
                  </div>

                  {/* Delivery */}
                  <div>
                    <p className="text-sm text-gray-500">
                      Delivery
                    </p>

                    <p className="mt-1 font-semibold">
                      {formatDate(order.deliveryDate)}
                    </p>
                  </div>
                </div>

                {/* Special Instructions */}
                {order.specialInstructions && (
                  <div className="mt-6 rounded-xl bg-gray-50 p-4">
                    <p className="text-sm font-semibold text-gray-700">
                      Special Instructions
                    </p>

                    <p className="mt-1 text-sm text-gray-600">
                      {order.specialInstructions}
                    </p>
                  </div>
                )}
              </div>

              {/* Book Again */}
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

      {/* Footer */}
      <footer className="border-t bg-white px-5 py-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-bold text-blue-700">
            Crystal Clean
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Professional laundry & dry cleaning service.
          </p>
        </div>
      </footer>
    </main>
  );
}