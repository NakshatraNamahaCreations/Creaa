import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Philosophy from './pages/Philosophy';
import MissionAndVision from './pages/MissionAndVision';
import ManagementSpeaks from './pages/ManagementSpeaks';
import WhyCreaa from './pages/WhyCreaa';
import PrePrimaryMontessori from './pages/PrePrimaryMontessori';
import ElementaryMontessori from './pages/ElementaryMontessori';
import CBSCurriculum from './pages/CBSCurriculum';
import Friyay from './pages/Friyay';
import AdmissionProcess from './pages/AdmissionProcess';
import RulesAndRegulations from './pages/RulesAndRegulations';
import Facilities from './pages/Facilities';
import Activities from './pages/Activities';
import Gallery from './pages/Gallery';
import MandatoryDisclosure from './pages/MandatoryDisclosure';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/philosophy" element={<Philosophy />} />
          <Route path="/mission-and-vision" element={<MissionAndVision />} />
          <Route path="/management-speaks" element={<ManagementSpeaks />} />
          <Route path="/why-creaa" element={<WhyCreaa />} />
          <Route path="/pre-primary-montessori" element={<PrePrimaryMontessori />} />
          <Route path="/elementary-montessori" element={<ElementaryMontessori />} />
          <Route path="/cbsc-curriculum" element={<CBSCurriculum />} />
          <Route path="/friyay" element={<Friyay />} />
          <Route path="/admission-process" element={<AdmissionProcess />} />
          <Route path="/rules-and-regulations" element={<RulesAndRegulations />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/mandatory-disclosure" element={<MandatoryDisclosure />} />
          <Route path="/contact-us" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
