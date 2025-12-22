import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import VideoGallery from "@/components/VideoGallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SEOContent from "@/components/SEOContent";

export default function Home() {
  return (
    <main className="min-h-screen">
      <header>
        <Navbar />
      </header>
      
      <section>
        <Hero />
      </section>
      
      <section id="services">
        <Services />
      </section>
      
      <section id="gallery">
        <Gallery />
      </section>
      
      <section id="videos">
        <VideoGallery />
      </section>
      
      <section id="contact">
        <Contact />
      </section>
      
      <footer>
        <Footer />
      </footer>
      
      <SEOContent />
    </main>
  );
}
