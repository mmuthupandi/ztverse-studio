import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Nav />
      <section className="flex-grow pt-32 pb-16 px-6 md:px-12 lg:px-24 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Privacy Policy</h1>
        <div className="prose prose-lg prose-invert opacity-80 space-y-6">
          <p>Last updated: [Date]</p>
          <h2>1. Introduction</h2>
          <p>Welcome to ZTverse Studios. We respect your privacy and are committed to protecting your personal data.</p>
          <h2>2. Data We Collect</h2>
          <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows: Identity Data, Contact Data, Technical Data, etc.</p>
          <h2>3. How We Use Your Data</h2>
          <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data to perform a contract, or where it is necessary for our legitimate interests.</p>
          {/* Add more legal text as needed */}
        </div>
      </section>
      <Footer />
    </main>
  );
}
