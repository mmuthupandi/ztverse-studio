import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function ProjectPage({ params }: { params: { slug: string } }) {
  return (
    <main className="min-h-screen flex flex-col">
      <Nav />
      <section className="flex-grow pt-32 pb-16 px-6 md:px-12 lg:px-24">
        <p className="text-sm tracking-widest uppercase opacity-60 mb-4">Case Study</p>
        <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight capitalize">
          {params.slug.replace(/-/g, " ")}
        </h1>
        
        <div className="aspect-video bg-ink/5 rounded-3xl mb-16 overflow-hidden">
           {/* Hero image placeholder */}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-3xl font-semibold">The Challenge</h2>
            <p className="opacity-70 leading-relaxed text-lg">
              Detailed description of the project requirements, the problem the client was facing, and the goals we set out to achieve.
            </p>
            
            <h2 className="text-3xl font-semibold pt-8">The Solution</h2>
            <p className="opacity-70 leading-relaxed text-lg">
              How we approached the problem, the technologies we used, and the innovative solutions we implemented to deliver a premium experience.
            </p>
          </div>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-medium mb-2">Services</h3>
              <ul className="opacity-70 space-y-1">
                <li>UI/UX Design</li>
                <li>Frontend Development</li>
                <li>Backend Architecture</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">Technologies</h3>
              <ul className="opacity-70 space-y-1">
                <li>Next.js</li>
                <li>Tailwind CSS</li>
                <li>GSAP</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
