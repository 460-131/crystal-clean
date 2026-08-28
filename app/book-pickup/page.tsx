"use client";

import { FormEvent, useState } from "react";

export default function BookPickup() {
  const [submitted, setSubmitted] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const [locationLoading, setLocationLoading] = useState(false);
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [locationMessage, setLocationMessage] = useState("");

  function getCurrentLocation() {
    if (!navigator.geolocation) {
      setLocationMessage(
        "Your browser does not support location services."
      );
      return;
    }

    setLocationLoading(true);
    setLocationMessage("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setLatitude(lat);
        setLongitude(lng);

        setLocationMessage(
          "✓ Location selected successfully."
        );

        setLocationLoading(false);
      },
      (error) => {
        console.error("Location error:", error);

        let message =
          "Could not get your location.";

        if (error.code === 1) {
          message =
            "Location permission was denied. Please allow location access in your browser.";
        } else if (error.code === 2) {
          message =
            "Your location could not be determined. Please try again.";
        } else if (error.code === 3) {
          message =
            "Location request timed out. Please try again.";
        }

        setLocationMessage(message);
        setLocationLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const orderData = {
      name: formData.get("name"),
      mobile: formData.get("mobile"),
      address: formData.get("address"),

      latitude,
      longitude,

      clothesType: formData.get("clothes"),
      quantity: formData.get("quantity"),

      pickupDate: formData.get("pickupDate"),
      pickupTime: formData.get("pickupTime"),

      deliveryDate: formData.get("deliveryDate"),
      deliveryTime: formData.get("deliveryTime"),

      specialInstructions:
        formData.get("instructions"),

      paymentMethod: formData.get("payment"),
    };

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const responseText = await response.text();

      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        console.error(
          "Server returned non-JSON response:"
        );
        console.error(responseText);

        alert(
          "The server returned an unexpected response. Please check the VS Code terminal."
        );

        return;
      }

      if (!response.ok) {
        console.error("API Error:", result);

        alert(
          result.error ||
            "Something went wrong while creating your order."
        );

        return;
      }

      console.log(
        "Order created:",
        result.orderNumber
      );

      setOrderNumber(result.orderNumber);
      setSubmitted(true);
    } catch (error) {
      console.error("Connection error:", error);

      alert(
        "Could not connect to the server. Please make sure the Next.js server is running."
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-gray-50 px-5 py-10">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
            ✓
          </div>

          <h1 className="mt-5 text-3xl font-bold text-gray-900">
            Pickup Request Received!
          </h1>

          <p className="mt-3 text-gray-600">
            Thank you for choosing Crystal Clean.
            Your pickup request has been received.
          </p>

          <div className="mt-6 rounded-xl bg-blue-50 p-5">
            <p className="text-sm font-medium text-gray-600">
              Your Order ID
            </p>

            <p className="mt-1 text-2xl font-bold text-blue-700">
              {orderNumber}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Please save this Order ID for tracking
              your order.
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href="/track-order"
              className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Track Order
            </a>

            <a
              href="/"
              className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
            >
              Back to Home
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <div>
            <a
              href="/"
              className="text-2xl font-bold text-blue-700"
            >
              Crystal Clean
            </a>

            <p className="text-sm text-gray-500">
              Free Home Pickup & Delivery
            </p>
          </div>

          <a
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-blue-700"
          >
            ← Home
          </a>
        </div>
      </header>

      {/* Booking Section */}
      <section className="px-5 py-10 sm:py-14">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Crystal Clean
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
              Book a Pickup
            </h1>

            <p className="mt-3 text-gray-600">
              Fill in your details and we&apos;ll
              collect your clothes from your doorstep.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8"
          >
            {/* Customer Information */}
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Customer Information
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Full Name *
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mobile"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Mobile Number *
                  </label>

                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    required
                    placeholder="03XX XXXXXXX"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            {/* Pickup Location */}
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Pickup Location
              </h2>

              <label
                htmlFor="address"
                className="mb-2 mt-5 block text-sm font-semibold text-gray-700"
              >
                Complete Address *
              </label>

              <textarea
                id="address"
                name="address"
                required
                rows={3}
                placeholder="House number, street, area, city"
                className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="button"
                onClick={getCurrentLocation}
                disabled={locationLoading}
                className="mt-3 w-full rounded-xl border-2 border-dashed border-blue-300 bg-blue-50 px-4 py-3 font-semibold text-blue-700 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {locationLoading
                  ? "Getting your location..."
                  : "📍 Use My Current Location"}
              </button>

              {locationMessage && (
                <p className="mt-2 text-sm text-gray-600">
                  {locationMessage}
                </p>
              )}

              {latitude !== null &&
                longitude !== null && (
                  <div className="mt-3 rounded-xl bg-green-50 p-4">
                    <p className="text-sm font-semibold text-green-700">
                      ✓ Location selected
                    </p>

                    <p className="mt-1 text-xs text-green-700">
                      Latitude: {latitude.toFixed(6)}
                      <br />
                      Longitude: {longitude.toFixed(6)}
                    </p>

                    <a
                      href={`https://www.google.com/maps?q=${latitude},${longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm font-semibold text-blue-700 hover:underline"
                    >
                      View on Google Maps →
                    </a>
                  </div>
                )}

              <p className="mt-2 text-xs text-gray-500">
                Please allow location access when your
                browser asks for permission.
              </p>
            </div>

            {/* Clothes */}
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Clothes Details
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="clothes"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    کپڑوں کی قسم *
                  </label>

                  <select
                    id="clothes"
                    name="clothes"
                    required
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">
                      Select type
                    </option>

                    <option value="shirts">
                      Shirts
                    </option>

                    <option value="pants">
                      Pants / Trousers
                    </option>

                    <option value="suits">
                      Suits
                    </option>

                    <option value="shalwar-kameez">
                      Shalwar Kameez
                    </option>

                    <option value="dresses">
                      Dresses
                    </option>

                    <option value="bedsheets">
                      Bedsheets
                    </option>

                    <option value="curtains">
                      Curtains
                    </option>

                    <option value="other">
                      Other
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quantity"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    تعداد *
                  </label>

                  <input
                    id="quantity"
                    name="quantity"
                    type="number"
                    min="1"
                    required
                    placeholder="Number of items"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            {/* Pickup and Delivery */}
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Pickup & Delivery
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="pickup-date"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Pickup Date *
                  </label>

                  <input
                    id="pickup-date"
                    name="pickupDate"
                    type="date"
                    required
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pickup-time"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Pickup Time *
                  </label>

                  <input
                    id="pickup-time"
                    name="pickupTime"
                    type="time"
                    required
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="delivery-date"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Delivery Date *
                  </label>

                  <input
                    id="delivery-date"
                    name="deliveryDate"
                    type="date"
                    required
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="delivery-time"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Delivery Time *
                  </label>

                  <input
                    id="delivery-time"
                    name="deliveryTime"
                    type="time"
                    required
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            {/* Special Instructions */}
            <div>
              <label
                htmlFor="instructions"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Special Instructions
              </label>

              <textarea
                id="instructions"
                name="instructions"
                rows={4}
                placeholder="Any special instructions for your clothes?"
                className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Payment */}
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Payment Method
              </h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-300 p-4 hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="COD"
                    defaultChecked
                  />

                  <span className="font-medium">
                    Cash on Delivery
                  </span>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-300 p-4 hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="ONLINE"
                  />

                  <span className="font-medium">
                    Online Payment
                  </span>
                </label>
              </div>

              <p className="mt-2 text-xs text-gray-500">
                Online payment will be connected later.
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-700 px-6 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Creating Order..."
                : "Confirm Pickup →"}
            </button>

            <p className="text-center text-xs text-gray-500">
              By submitting this form, you agree to be
              contacted by Crystal Clean regarding your
              order.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}