import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Nav />
      <section className="flex-grow pt-32 pb-16 px-6 md:px-12 lg:px-24 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">Let's Talk</h1>
          <p className="text-lg md:text-2xl max-w-xl opacity-80 mb-12">
            Have a project in mind? We'd love to hear about it. Drop us a message and we'll get back to you shortly.
          </p>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-xl mb-1">Email</h3>
              <a href="mailto:hello@ztverse.in" className="opacity-70 hover:opacity-100 transition-opacity">hello@ztverse.in</a>
            </div>
            <div>
              <h3 className="font-semibold text-xl mb-1">Location</h3>
              <p className="opacity-70">Global, Remote First</p>
            </div>
          </div>
        </div>
        
        <form className="space-y-8 bg-ink/5 p-8 md:p-12 rounded-3xl">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2 opacity-70">Name</label>
            <input type="text" id="name" className="w-full bg-transparent border-b border-ink/20 py-3 focus:outline-none focus:border-ink transition-colors" placeholder="John Doe" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2 opacity-70">Email</label>
            <input type="email" id="email" className="w-full bg-transparent border-b border-ink/20 py-3 focus:outline-none focus:border-ink transition-colors" placeholder="john@example.com" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2 opacity-70">Message</label>
            <textarea id="message" rows={4} className="w-full bg-transparent border-b border-ink/20 py-3 focus:outline-none focus:border-ink transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
          </div>
          <button type="submit" className="w-full py-4 bg-ink text-bg rounded-full font-medium hover:scale-[1.02] transition-transform">
            Send Message
          </button>
        </form>
      </section>
      <Footer />
    </main>
  );
}
