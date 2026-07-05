import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Nav />
      <section className="flex-grow pt-32 pb-16 px-6 md:px-12 lg:px-24">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">Services</h1>
        <p className="text-lg md:text-2xl max-w-4xl opacity-80 mb-16">
          From concept to deployment, we offer end-to-end solutions that redefine the digital landscape.
        </p>
        
        <div className="space-y-24">
          <div className="border-t border-ink/20 pt-12">
            <h2 className="text-4xl font-semibold mb-6">Web Development</h2>
            <p className="opacity-70 leading-relaxed max-w-3xl mb-8">
              We build blazing-fast, SEO-optimized, and visually stunning web applications using Next.js, React, and cutting-edge animation libraries like GSAP and Framer Motion.
            </p>
          </div>
          
          <div className="border-t border-ink/20 pt-12">
            <h2 className="text-4xl font-semibold mb-6">App Development</h2>
            <p className="opacity-70 leading-relaxed max-w-3xl mb-8">
              Native and cross-platform mobile experiences that feel smooth, look premium, and keep users engaged.
            </p>
          </div>
          
          <div className="border-t border-ink/20 pt-12">
            <h2 className="text-4xl font-semibold mb-6">Game Development</h2>
            <p className="opacity-70 leading-relaxed max-w-3xl mb-8">
              Immersive 3D and 2D games built with modern engines, ensuring high performance across devices.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
