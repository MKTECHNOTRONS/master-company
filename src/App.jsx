import Affiliations from "./components/Affiliations";
import BecomeMahirSection from "./components/BecomeMahirSection";
import DownloadAppSection from "./components/DownloadAppSection";
import Footer from "./components/Footer";
import Home from "./components/Home";
import ServiceList from "./components/ServiceList";
import WhyChooseUs from "./components/WhyChooseUs";

export default function App() {
  return <>
  <Home />
  <ServiceList />
  <DownloadAppSection />
  <WhyChooseUs />
  <BecomeMahirSection />
  <Affiliations />
  <Footer />
  </>;
}
