import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

const projects = [
  { id: "project-alpha", title: "Project Alpha", category: "Web App" },
  { id: "project-beta", title: "Project Beta", category: "Mobile App" },
  { id: "project-gamma", title: "Project Gamma", category: "3D Experience" },
];

export default function WorkPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Nav />
      <section className="flex-grow pt-32 pb-16 px-6 md:px-12 lg:px-24">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">Our Work</h1>
        <p className="text-lg md:text-2xl max-w-4xl opacity-80 mb-16">
          A showcase of our recent projects, highlighting our expertise in design, development, and digital innovation.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link 
              key={project.id} 
              href={`/work/${project.id}`}
              className="group block"
            >
              <div className="aspect-[4/3] bg-ink/5 rounded-2xl mb-6 overflow-hidden relative">
                {/* Placeholder for project image */}
                <div className="absolute inset-0 bg-gradient-to-br from-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <h3 className="text-2xl font-semibold mb-2 group-hover:translate-x-2 transition-transform duration-300">{project.title}</h3>
              <p className="opacity-60">{project.category}</p>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
