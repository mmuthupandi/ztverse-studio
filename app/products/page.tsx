import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function ProductsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Nav />
      <section className="flex-grow pt-32 pb-16 px-6 md:px-12 lg:px-24">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">Products</h1>
        <p className="text-lg md:text-2xl max-w-4xl opacity-80 mb-16">
          Explore our suite of in-house digital products designed to accelerate development and enhance user experiences.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="border border-ink/10 rounded-3xl p-8 hover:bg-ink/5 transition-colors duration-300">
            <h2 className="text-3xl font-semibold mb-4">Product One</h2>
            <p className="opacity-70 leading-relaxed mb-8">
              A revolutionary tool for managing digital assets in the 3D space. Build faster and deploy smarter.
            </p>
            <button className="px-6 py-3 bg-ink text-bg rounded-full font-medium hover:scale-105 transition-transform">
              Learn More
            </button>
          </div>
          
          <div className="border border-ink/10 rounded-3xl p-8 hover:bg-ink/5 transition-colors duration-300">
            <h2 className="text-3xl font-semibold mb-4">Product Two</h2>
            <p className="opacity-70 leading-relaxed mb-8">
              An advanced animation library wrapper that simplifies complex GSAP timelines for React developers.
            </p>
            <button className="px-6 py-3 bg-ink text-bg rounded-full font-medium hover:scale-105 transition-transform">
              Learn More
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
