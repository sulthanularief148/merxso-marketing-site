import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Modules from '../components/Modules';
import ErpCore from '../components/ErpCore';
import SEOProductFeatures from '../components/SEOProductFeatures';
import WhyDifferent from '../components/WhyDifferent';
import Portals from '../components/Portals';
import Integrations from '../components/Integrations';
import ClosingCta from '../components/ClosingCta';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import Faq from '../components/Faq';
import Chains from '../components/Chains';
import StatsStrip from '../components/cinema/StatsStrip';
import CinemaRoot from '../components/cinema/CinemaRoot';

export default function Home() {
  return (
    <CinemaRoot>
      <Navbar />
      <main>
        <Hero />
        <StatsStrip />
        <Chains />
        <Modules />
        <ErpCore />
        <Reveal>
          <SEOProductFeatures />
        </Reveal>
        <WhyDifferent />
        <Portals />
        <Integrations />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
    </CinemaRoot>
  );
}
