import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollFloat from "@/components/ScrollFloat";

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Nav />
      <section className="flex-grow pt-32 pb-16 px-6 md:px-12 lg:px-24">
        <ScrollFloat
          containerClassName="!my-0 mb-8"
          textClassName="text-5xl md:text-7xl font-bold tracking-tight !leading-tight"
          scrub={false}
        >
          About Us
        </ScrollFloat>
        <p className="text-lg md:text-2xl max-w-4xl opacity-80 mb-12">
          ZTverse Studios is a technology and digital product company building websites, applications, games, and innovative digital experiences for the future.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <ScrollFloat
              containerClassName="!my-0 mb-6"
              textClassName="text-3xl font-semibold !leading-tight"
              animationDuration={1}
              ease="power3.out"
              scrollStart="top bottom-=20%"
              scrub={false}
            >
              Our Mission
            </ScrollFloat>
            <p className="opacity-70 leading-relaxed">
              We go beyond ideas and beyond limits. Our mission is to craft digital experiences that not only look premium but perform flawlessly, driving real value for our clients and their users.
            </p>
          </div>
          <div>
            <ScrollFloat
              containerClassName="!my-0 mb-6"
              textClassName="text-3xl font-semibold !leading-tight"
              animationDuration={1}
              ease="power3.out"
              scrollStart="top bottom-=20%"
              scrub={false}
            >
              Our Culture
            </ScrollFloat>
            <p className="opacity-70 leading-relaxed">
              Innovation is at our core. We believe in continuous learning, pushing the boundaries of web technologies like WebGL and GSAP, and maintaining a high standard of design aesthetics.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
