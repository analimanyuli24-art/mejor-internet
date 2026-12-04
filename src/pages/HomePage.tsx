import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import Intro from '../components/Intro/Intro';
import PlanSection from '../components/PlanSection/PlanSection';
import Advantages from '../components/Advantages/Advantages';
import FAQ from '../components/FAQ/FAQ';
import Footer from '../components/Footer/Footer';
import { useLanding } from '../context/useLanding';

function HomePage() {
  const { config } = useLanding();

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Header />
      <Hero hero={config.hero} />
      <Intro intro={config.intro} />
      <PlanSection variant={config.variant} tabs={config.plansTabs} />
      <Advantages items={config.advantages} />
      <FAQ key={config.variant} items={config.faq} />
      <Footer />
    </main>
  );
}

export default HomePage;
