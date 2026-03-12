import Hero from '../components/Hero';
import About from '../components/About';
import Team from '../components/Team';
import NewPatients from '../components/NewPatients';
import Forms from '../components/Forms';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import Appointment from '../components/Appointment';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Team />
      <NewPatients />
      <Forms />
      <Services />
      <Testimonials />
      <Appointment />
      <Contact />
    </main>
  );
}
