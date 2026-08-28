import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* ================= HEADER ================= */}

      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">

          {/* Logo */}

          <Link href="/" className="block">
            <h1 className="text-2xl font-bold text-blue-700">
              Crystal Clean
            </h1>

            <p className="text-xs text-gray-500">
              Dry Cleaning & Laundry
            </p>
          </Link>


          {/* Navigation */}

          <nav className="hidden items-center gap-6 md:flex">

            <Link
              href="/"
              className="text-sm font-semibold text-gray-700 hover:text-blue-700"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="text-sm font-semibold text-gray-700 hover:text-blue-700"
            >
              About
            </Link>

            <Link
              href="/track-order"
              className="text-sm font-semibold text-gray-700 hover:text-blue-700"
            >
              Track Order
            </Link>

            <Link
              href="/contact"
              className="text-sm font-semibold text-gray-700 hover:text-blue-700"
            >
              Contact
            </Link>

          </nav>


          {/* Call Button */}

          <a
            href="tel:+923001234567"
            className="rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Call Now
          </a>

        </div>
      </header>


      {/* ================= HERO ================= */}

      <section className="bg-blue-700 px-5 py-20 text-white">

        <div className="mx-auto max-w-6xl">

          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-200">
            Professional Laundry & Dry Cleaning
          </p>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Clean Clothes.
            <br />
            Delivered to Your Door.
          </h2>

          <p className="mt-5 max-w-xl text-lg text-blue-100">
            Enjoy professional cleaning with convenient home pickup
            and delivery.
          </p>


          {/* Main Buttons */}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">

            <Link
              href="/book-pickup"
              className="rounded-xl bg-white px-7 py-4 text-center font-bold text-blue-700 shadow-lg transition hover:bg-gray-100"
            >
              Book Pickup →
            </Link>

            <Link
              href="/track-order"
              className="rounded-xl border-2 border-white px-7 py-4 text-center font-bold text-white transition hover:bg-white hover:text-blue-700"
            >
              Track Order
            </Link>

          </div>


          {/* Feature */}

          <div className="mt-8 flex items-center gap-3">

            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-bold text-blue-700">
              ✓
            </span>

            <span className="font-medium">
              Free Home Pickup & Delivery
            </span>

          </div>

        </div>

      </section>


      {/* ================= SERVICES ================= */}

      <section className="bg-gray-50 px-5 py-16">

        <div className="mx-auto max-w-6xl">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Our Services
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              Quality Cleaning Services
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-gray-600">
              Professional care for your clothes with convenient
              pickup and delivery.
            </p>

          </div>


          <div className="mt-10 grid gap-5 sm:grid-cols-3">

            <ServiceCard
              icon="👔"
              title="Dry Cleaning"
              description="Professional cleaning for your valuable clothes."
            />

            <ServiceCard
              icon="👕"
              title="Laundry"
              description="Fresh and clean everyday clothes."
            />

            <ServiceCard
              icon="✨"
              title="Ironing"
              description="Perfectly pressed clothes, ready to wear."
            />

          </div>

        </div>

      </section>


      {/* ================= HOW IT WORKS ================= */}

      <section className="px-5 py-16">

        <div className="mx-auto max-w-6xl">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Simple Process
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              How It Works
            </h2>

          </div>


          <div className="mt-10 grid gap-8 sm:grid-cols-4">

            <Step number="1" title="Book Pickup" />

            <Step number="2" title="We Pick Up" />

            <Step number="3" title="We Clean" />

            <Step number="4" title="We Deliver" />

          </div>

        </div>

      </section>


      {/* ================= TRACK ORDER CTA ================= */}

      <section className="bg-blue-50 px-5 py-14">

        <div className="mx-auto max-w-4xl text-center">

          <h2 className="text-3xl font-bold text-gray-900">
            Already Have an Order?
          </h2>

          <p className="mt-3 text-gray-600">
            Track your laundry order and see its current status.
          </p>

          <Link
            href="/track-order"
            className="mt-6 inline-block rounded-xl bg-blue-700 px-7 py-3 font-bold text-white hover:bg-blue-800"
          >
            Track My Order →
          </Link>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="bg-gray-900 px-5 py-16 text-center text-white">

        <h2 className="text-3xl font-bold">
          Ready for Fresh, Clean Clothes?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-gray-300">
          Book your pickup today and let Crystal Clean take care
          of the rest.
        </p>

        <Link
          href="/book-pickup"
          className="mt-7 inline-block rounded-xl bg-blue-600 px-7 py-4 font-bold text-white hover:bg-blue-500"
        >
          Book Pickup
        </Link>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="border-t bg-white px-5 py-10">

        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">

          {/* Brand */}

          <div>

            <h3 className="text-xl font-bold text-blue-700">
              Crystal Clean
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Professional laundry and dry cleaning with
              convenient home pickup and delivery.
            </p>

          </div>


          {/* Quick Links */}

          <div>

            <h3 className="font-bold text-gray-900">
              Quick Links
            </h3>

            <div className="mt-3 space-y-2 text-sm">

              <Link
                href="/"
                className="block text-gray-600 hover:text-blue-700"
              >
                Home
              </Link>

              <Link
                href="/book-pickup"
                className="block text-gray-600 hover:text-blue-700"
              >
                Book Pickup
              </Link>

              <Link
                href="/track-order"
                className="block text-gray-600 hover:text-blue-700"
              >
                Track Order
              </Link>

              <Link
                href="/about"
                className="block text-gray-600 hover:text-blue-700"
              >
                About Us
              </Link>

              <Link
                href="/contact"
                className="block text-gray-600 hover:text-blue-700"
              >
                Contact Us
              </Link>

            </div>

          </div>


          {/* Contact */}

          <div>

            <h3 className="font-bold text-gray-900">
              Contact
            </h3>

            <div className="mt-3 space-y-2 text-sm text-gray-600">

              <p>📞 +92 300 1234567</p>

              <p>📧 info@crystalclean.com</p>

              <p>📍 Your City, Pakistan</p>

            </div>

          </div>

        </div>


        <div className="mx-auto mt-8 max-w-6xl border-t pt-6 text-center text-xs text-gray-400">

          © 2026 Crystal Clean Dry Cleaners. All rights reserved.

        </div>

      </footer>

    </main>
  );
}


/* ================= SERVICE CARD ================= */

function ServiceCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="text-4xl">
        {icon}
      </div>

      <h3 className="mt-4 text-xl font-bold text-gray-900">
        {title}
      </h3>

      <p className="mt-2 text-gray-600">
        {description}
      </p>

    </div>
  );
}


/* ================= STEP ================= */

function Step({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div className="text-center">

      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-700 text-xl font-bold text-white">
        {number}
      </div>

      <h3 className="mt-4 font-bold text-gray-900">
        {title}
      </h3>

    </div>
  );
}