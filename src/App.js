import Navbar from "./components/NavBar";
import Hero from "./components/Hero";
import MembershipBanner from "./components/MembershipBanner";
import PromoSection from "./components/PromoSection";
import PopularDestinations from "./components/PopularDestinations";

const App = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <MembershipBanner />
      <PromoSection />
      <PopularDestinations />
    </div>
  );
};

export default App;
