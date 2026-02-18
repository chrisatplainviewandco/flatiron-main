import Image from "next/image";
import Link from "next/link";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

export default function NotFound() {
  return (
    <>
      <Nav variant="light" />

      <main className="min-h-screen flex items-center justify-center bg-neutral-white px-4 md:px-8 lg:px-20">
        <div className="flex flex-col items-center text-center max-w-xl">
          {/* Large 404 with logo icon overlaid */}
          <div className="relative mb-8">
            <p
              className="text-[8rem] md:text-[12rem] font-medium leading-none tracking-tight text-neutral-gray-200 select-none"
              style={{ fontFamily: "var(--font-display)" }}
            >
              404
            </p>
            <div className="absolute inset-0 flex items-center justify-center">
              <Image
                src="/logo-icon-black.svg"
                alt=""
                width={56}
                height={49}
                className="opacity-20"
              />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-display-md text-neutral-black mb-3">
            Page not found
          </h1>

          {/* Description */}
          <p className="text-body-lg text-neutral-gray-500 mb-10 max-w-md">
            The page you're looking for doesn't exist or has been moved. Let's
            get you back on track.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center font-semibold transition-colors rounded-full bg-primary-dark-blue text-neutral-white hover:bg-primary-darker-blue px-8 py-3 text-body-base"
            >
              Back to Home
            </Link>
            <Link
              href="/company"
              className="inline-flex items-center justify-center font-semibold transition-colors rounded-full border border-neutral-gray-200 text-neutral-gray-700 hover:bg-neutral-gray-100 px-8 py-3 text-body-base"
            >
              About Us
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
