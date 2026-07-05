import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Nav />
      <section className="flex-grow pt-32 pb-16 px-6 md:px-12 lg:px-24 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Terms of Service</h1>
        <div className="prose prose-lg prose-invert opacity-80 space-y-6">
          <p>Last updated: [Date]</p>
          <h2>1. Terms</h2>
          <p>By accessing the website at ZTverse Studios, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>
          <h2>2. Use License</h2>
          <p>Permission is granted to temporarily download one copy of the materials (information or software) on ZTverse Studios' website for personal, non-commercial transitory viewing only.</p>
          <h2>3. Disclaimer</h2>
          <p>The materials on ZTverse Studios' website are provided on an 'as is' basis. ZTverse Studios makes no warranties, expressed or implied.</p>
          {/* Add more legal text as needed */}
        </div>
      </section>
      <Footer />
    </main>
  );
}
