import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import {
  About,
  Services,
  TechStack,
  Contact,
  DownloadCTA,
  Footer,
} from '@/components/sections/Sections';

export default function App() {
  return (
    <div className="bg-black text-white min-h-screen antialiased">
      <Header />
      <Hero />
      <About />
      <Services />
      <TechStack />
      <Contact />
      <DownloadCTA />
      <Footer />
    </div>
  );
}
