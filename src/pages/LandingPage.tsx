import LandingNavbar from "../components/LandingNavbar";
import LandingHero from "../components/LandingHero";
import LandingStats from "../components/LandingStats";
import WhySamaanFooter from "../components/WhySamaanFooter";
import TrendingProducts from "../components/TrendingProducts";
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white ">
      <LandingNavbar />
      <LandingHero />
      <LandingStats />
      <TrendingProducts />
      <WhySamaanFooter />
      {/* Hero section comes here */}
    </div>
  );
}
