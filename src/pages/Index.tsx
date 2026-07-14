import Snowfall from '@/components/landing/Snowfall';
import Header from '@/components/landing/Header';
import Hero from '@/components/landing/Hero';
import Features from '@/components/landing/Features';
import NewYearNight from '@/components/landing/NewYearNight';
import Menu from '@/components/landing/Menu';
import Pricing from '@/components/landing/Pricing';
import Accommodation from '@/components/landing/Accommodation';
import Breakfast from '@/components/landing/Breakfast';
import Holidays from '@/components/landing/Holidays';
import Legend from '@/components/landing/Legend';
import Booking from '@/components/landing/Booking';
import Footer from '@/components/landing/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-deepblue text-foreground font-body overflow-x-hidden">
      <Snowfall />
      <Header />
      <main>
        <Hero />
        <Features />
        <NewYearNight />
        <Menu />
        <Pricing />
        <Accommodation />
        <Breakfast />
        <Holidays />
        <Legend />
        <Booking />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
