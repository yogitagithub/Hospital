import Header from "@/components/sections/header";
import HeroSearch from "@/components/sections/hero-search";
import ServiceGrid from "@/components/sections/service-grid";
import CategoryScroll from "@/components/sections/category-scroll";
import Promotions from "@/components/sections/promotions";
import TopDoctors from "@/components/sections/top-doctors";
import SymptomsDiseases from "@/components/sections/symptoms-diseases";
import Testimonials from "@/components/sections/testimonials";
import TopHospitals from "@/components/sections/top-hospitals";
import HealthBlogs from "@/components/sections/health-blogs";
import WhyMediHelp from "@/components/sections/why-medihelp";
import AppShowcase from "@/components/sections/app-showcase";
import OurPartners from "@/components/sections/our-partners";
import CityDoctorLinks from "@/components/sections/city-doctor-links";
import Footer from "@/components/sections/footer";
import BottomNav from "@/components/sections/bottom-nav";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSearch />
        <ServiceGrid />
        <CategoryScroll />
        <Promotions />
        <TopDoctors />
        <SymptomsDiseases />
        <TopHospitals />
        <Testimonials />
        <HealthBlogs />
        <WhyMediHelp />
        <AppShowcase />
        <OurPartners />
        <CityDoctorLinks />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}
