import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col">
      <Nav />
      <section className="flex-grow flex flex-col items-center justify-center pt-32 pb-16 px-6 text-center">
        <h1 className="text-9xl font-bold mb-4">404</h1>
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">Page Not Found</h2>
        <p className="opacity-70 max-w-md mb-10 text-lg">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link 
          href="/"
          className="px-8 py-4 bg-ink text-bg rounded-full font-medium hover:scale-105 transition-transform"
        >
          Return Home
        </Link>
      </section>
      <Footer />
    </main>
  );
}
