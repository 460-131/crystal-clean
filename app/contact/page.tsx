import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* HEADER */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link href="/" className="block">
            <h1 className="text-2xl font-bold text-blue-700">
              Crystal Clean
            </h1>
            <p className="text-xs text-gray-500">
              Dry Cleaning & Laundry
            </p>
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

      {/* HERO */}
      <section className="bg-blue-700 px-5 py-16 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
            Get In Touch
          </p>

          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
            Contact Crystal Clean
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-lg text-blue-100">
            Have a question about your order or our services?
            We are here to help.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 md:grid-cols-2">
            {/* CONTACT INFORMATION */}
            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="text-2xl font-bold">
                Contact Information
              </h2>

              <p className="mt-3 text-gray-600">
                You can contact us using any of the options below.
              </p>

              {/* PHONE */}
              <div className="mt-7 flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
                  📞
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500">
                    Phone
                  </p>

                  <div className="mt-1 space-y-1">
                    <a
                      href="tel:+923090834647"
                      className="block font-bold text-blue-700 hover:text-blue-800"
                    >
                      03090834647
                    </a>

                    <a
                      href="tel:+923198548165"
                      className="block font-bold text-blue-700 hover:text-blue-800"
                    >
                      03198548165
                    </a>

                    <a
                      href="tel:+923227363212"
                      className="block font-bold text-blue-700 hover:text-blue-800"
                    >
                      03227363212
                    </a>
                  </div>
                </div>
              </div>

              {/* EMAIL */}
              <div className="mt-6 flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
                  📧
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-500">
                    Email
                  </p>

                  <a
                    href="mailto:infocrystalclean79@gmail.com"
                    className="mt-1 block break-all font-bold text-blue-700 hover:text-blue-800"
                  >
                    infocrystalclean79@gmail.com
                  </a>
                </div>
              </div>

              {/* ADDRESS */}
              <div className="mt-6 flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
                  📍
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500">
                    Address
                  </p>

                  <p className="mt-1 font-bold leading-6">
                    Shop 27-I, Street 23,
                    <br />
                    Wah Model Town Phase 2
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Wah Cantt, Pakistan
                  </p>
                </div>
              </div>

              {/* HOURS */}
              <div className="mt-6 flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
                  🕐
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500">
                    Opening Hours
                  </p>

                  <p className="mt-1 font-bold leading-6">
                    Monday – Thursday
                    <br />
                    Saturday – Sunday
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    8:00 AM – 7:30 PM
                  </p>
                </div>
              </div>
            </div>

            {/* QUICK ACTIONS */}
            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="text-2xl font-bold">
                How Can We Help?
              </h2>

              <p className="mt-3 text-gray-600">
                Choose an option below to get started.
              </p>

              {/* BOOK PICKUP */}
              <Link
                href="/book-pickup"
                className="mt-7 block rounded-xl bg-blue-700 p-5 text-white transition hover:bg-blue-800"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-bold">
                      Book a Pickup
                    </p>

                    <p className="mt-1 text-sm text-blue-100">
                      Schedule your laundry pickup.
                    </p>
                  </div>

                  <span className="text-2xl">→</span>
                </div>
              </Link>

              {/* TRACK ORDER */}
              <Link
                href="/track-order"
                className="mt-4 block rounded-xl border border-gray-200 bg-gray-50 p-5 transition hover:bg-gray-100"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-gray-900">
                      Track Your Order
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Check the current status of your order.
                    </p>
                  </div>

                  <span className="text-2xl">→</span>
                </div>
              </Link>

              {/* CALL US */}
              <a
                href="tel:+923227363212"
                className="mt-4 block rounded-xl border border-gray-200 bg-gray-50 p-5 transition hover:bg-gray-100"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-gray-900">
                      Call Us
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Call us directly at 03227363212.
                    </p>
                  </div>

                  <span className="text-2xl">📞</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            <Faq
              question="How do I book a pickup?"
              answer="Use the Book Pickup page, enter your customer and order details, and submit the request."
            />

            <Faq
              question="How can I track my order?"
              answer="Go to Track Order and enter your Order ID and the mobile number used when placing the order."
            />

            <Faq
              question="Do you provide home delivery?"
              answer="Yes. Crystal Clean provides convenient home pickup and delivery."
            />

            <Faq
              question="How can I contact Crystal Clean?"
              answer="You can call us, send an email, or use the contact information provided on this page."
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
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
            href="/about"
            className="text-gray-600 hover:text-blue-700"
          >
            About
          </Link>

          <Link
            href="/track-order"
            className="text-gray-600 hover:text-blue-700"
          >
            Track Order
          </Link>
        </div>
      </footer>
    </main>
  );
}

function Faq({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
      <h3 className="font-bold text-gray-900">
        {question}
      </h3>

      <p className="mt-2 text-sm leading-6 text-gray-600">
        {answer}
      </p>
    </div>
  );
}