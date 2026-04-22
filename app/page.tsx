import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Partnerships from "./components/Partnerships";
import DomainCards from "./components/DomainCards";
import Timeline from "./components/Timeline";
import CourseCards from "./components/CourseCards";
import Audience from "./components/Audience";
import CATFramework from "./components/CATFramework";
import FAQ from "./components/FAQ";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Partnerships />
        <DomainCards />
        <Timeline />
        <CourseCards />
        <Audience />
        <CATFramework />
        <FAQ />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
