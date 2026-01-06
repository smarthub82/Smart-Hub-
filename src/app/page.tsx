import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import Marquee from '@/components/sections/marquee';
import Services from '@/components/sections/services';
import Cases from '@/components/sections/cases';
import Projects from '@/components/sections/projects';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Services />
        <Cases />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
