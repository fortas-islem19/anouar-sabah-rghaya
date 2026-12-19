import Hero from './Hero.jsx';
import PageCards from './PageCards.jsx';
import Features from './Features.jsx';
import Hotels from './Hotels.jsx';
import Testimonials from './Testimonials.jsx';

// الصفحة الرسمية: محور بسيط يقود الزائر إلى صفحة الموسم المناسب
export default function Home() {
  return (
    <>
      <Hero />
      <PageCards />
      <Features />
      <Hotels />
      <Testimonials />
    </>
  );
}
