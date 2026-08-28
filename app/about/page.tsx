import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      {/* ================= HEADER ================= */}

      <header className="border-b bg-white">

        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">

          <Link href="/">
            <div>
              <h1 className="text-2xl font-bold text-blue-700">
                Crystal Clean
              </h1>

              <p className="text-xs text-gray-500">
                Dry Cleaning & Laundry
              </p>
            </div>
          </Link>


          <div className="flex items-center gap-3">

            <Link
              href="/track-order"
              className="hidden text-sm font-semibold text-gray-600 hover:text-blue-700 sm:block"
            >
              Track Order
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


      {/* ================= HERO ================= */}

      <section className="bg-blue-700 px-5 py-16 text-center text-white">

        <div className="mx-auto max-w-4xl">

          <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
            About Crystal Clean
          </p>

          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
            Professional Care for Your Clothes
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-blue-100">
            We make laundry and dry cleaning simple, convenient,
            and reliable with professional cleaning and doorstep
            pickup and delivery.
          </p>

        </div>

      </section>


      {/* ================= ABOUT ================= */}

      <section className="px-5 py-16">

        <div className="mx-auto max-w-5xl">

          <div className="grid gap-10 md:grid-cols-2">

            {/* Our Story */}

            <div className="rounded-2xl bg-white p-7 shadow-sm">

              <div className="text-4xl">
                🧺
              </div>

              <h2 className="mt-5 text-2xl font-bold">
                Our Story
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Crystal Clean was created to provide a convenient
                and professional laundry experience for customers.
                Instead of spending your valuable time washing,
                cleaning, and ironing clothes, you can simply book
                a pickup and let our team handle the work.
              </p>

              <p className="mt-4 leading-7 text-gray-600">
                From everyday laundry to delicate garments, our
                goal is to provide reliable cleaning while making
                the entire process simple for our customers.
              </p>

            </div>


            {/* Our Mission */}

            <div className="rounded-2xl bg-white p-7 shadow-sm">

              <div className="text-4xl">
                ✨
              </div>

              <h2 className="mt-5 text-2xl font-bold">
                Our Mission
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Our mission is to deliver clean, fresh, and
                professionally cared-for clothes while providing
                excellent customer service.
              </p>

              <p className="mt-4 leading-7 text-gray-600">
                We believe laundry should be convenient. That is
                why Crystal Clean provides home pickup, professional
                cleaning, and doorstep delivery.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= VALUES ================= */}

      <section className="bg-white px-5 py-16">

        <div className="mx-auto max-w-6xl">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Why Choose Us
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              What We Care About
            </h2>

          </div>


          <div className="mt-10 grid gap-6 sm:grid-cols-3">

            <ValueCard
              icon="⭐"
              title="Quality"
              description="We focus on providing professional cleaning and careful handling of your clothes."
            />

            <ValueCard
              icon="🚚"
              title="Convenience"
              description="Book online and let us handle pickup and delivery from your doorstep."
            />

            <ValueCard
              icon="🤝"
              title="Reliability"
              description="We aim to provide dependable service and keep customers informed about their orders."
            />

          </div>

        </div>

      </section>


      {/* ================= PROCESS ================= */}

      <section className="px-5 py-16">

        <div className="mx-auto max-w-5xl">

          <div className="text-center">

            <h2 className="text-3xl font-bold">
              Simple From Start to Finish
            </h2>

            <p className="mt-3 text-gray-600">
              Our process is designed to save you time.
            </p>

          </div>


          <div className="mt-10 grid gap-6 sm:grid-cols-4">

            <Process
              number="1"
              title="Book"
              description="Schedule a pickup online."
            />

            <Process
              number="2"
              title="Pickup"
              description="We collect your clothes."
            />

            <Process
              number="3"
              title="Clean"
              description="Our team cleans and prepares them."
            />

            <Process
              number="4"
              title="Deliver"
              description="Your clothes are returned to you."
            />

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="bg-gray-900 px-5 py-16 text-center text-white">

        <h2 className="text-3xl font-bold">
          Ready to Get Started?
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-gray-300">
          Book your first pickup with Crystal Clean today.
        </p>

        <Link
          href="/book-pickup"
          className="mt-7 inline-block rounded-xl bg-blue-600 px-7 py-4 font-bold hover:bg-blue-500"
        >
          Book Pickup →
        </Link>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="border-t bg-white px-5 py-8 text-center">

        <p className="font-bold text-blue-700">
          Crystal Clean
        </p>

        <p className="mt-1 text-sm text-gray-500">
          Professional laundry & dry cleaning service.
        </p>

        <div className="mt-4 flex justify-center gap-5 text-sm">

          <Link
            href="/"
            className="text-gray-600 hover:text-blue-700"
          >
            Home
          </Link>

          <Link
            href="/contact"
            className="text-gray-600 hover:text-blue-700"
          >
            Contact
          </Link>

        </div>

      </footer>

    </main>
  );
}


/* ================= VALUE CARD ================= */

function ValueCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl bg-gray-50 p-7 text-center">

      <div className="text-4xl">
        {icon}
      </div>

      <h3 className="mt-4 text-xl font-bold">
        {title}
      </h3>

      <p className="mt-2 text-gray-600">
        {description}
      </p>

    </div>
  );
}


/* ================= PROCESS ================= */

function Process({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">

      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-700 font-bold text-white">
        {number}
      </div>

      <h3 className="mt-4 font-bold">
        {title}
      </h3>

      <p className="mt-2 text-sm text-gray-500">
        {description}
      </p>

    </div>
  );
}