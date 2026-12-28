import React from "react";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import HomePage from "../Home Page/HomePage";
import AboutUsPage from "../About/AboutUsPage";
import PAT from "../Services/PAT/PAT";
import FireAlarms from "../Services/Fire Alarms/FireAlarms";
import CCTV from "../Services/CCTV/CCTV";
import ContactUsPage from "../Contact Us/ContactUsPage";
import FAQPage from "../FAQ/FAQPage";
import "bootstrap/dist/css/bootstrap.min.css";
import ScrollToTop from "../../components/Top/ScrollToTop";
import LiveChat from '../../components/Chat Icon/LiveChat';
import ElectricalServices from "../Services/Electrical Installation & Maintenance/ElectricalServices";
import EmergencyElectrical from "../Services/Electrical Installation & Maintenance/EmergencyElectrical";
import EmergencyCallOut from "../Services/Emergency Call-Out/EmergencyCallOut";
import BookNow from "../Pricing Layout/BookNow";
import Feedback from "../Feedback/Feedback";
import ITDigitalServices from "../Services/IT & Digital Services/ITDigitalServices";
import EVCharging from "../Services/EV Charging/EVCharging";
import CertificatesPage from "../Certificates/CertificatesPage";


import Location from "../Locations/Location";
import SiteMetadata from "../../components/SEO/SiteMetadata";
import NotFoundPage from "../NotFound/NotFoundPage";

const Stack = () => {
  return (
    <Router>
      <ScrollToTop />
      <LiveChat />
      <Routes>
        {/* Route Definitions */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUsPage />} />
        
        <Route path="/services/PAT-testing" element={<PAT />} />
        <Route path="/services/Fire-alarms" element={<FireAlarms />} />
        <Route path="/services/CCTV" element={<CCTV />} />
        <Route path="/contact" element={<ContactUsPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/services/Electrical-Installation-Maintenance" element={<ElectricalServices />} />
        <Route path="/services/Emergency-Electrical" element={<EmergencyElectrical />} />
        <Route path="/services/Emergency-Call-Out" element={<EmergencyCallOut />} />
        <Route path="/services/emergency-call-out" element={<Navigate to="/services/Emergency-Call-Out" replace />} />
        <Route path="/services/emergency-electrical" element={<Navigate to="/services/Emergency-Electrical" replace />} />
        <Route path="/services/IT-Digital-Services" element={<ITDigitalServices />} />
        <Route path="/services/EV-Charging" element={<EVCharging />} />
        <Route path="/services/ev-charging" element={<Navigate to="/services/EV-Charging" replace />} />
        <Route path="/services/Certificates" element={<CertificatesPage />} />
        <Route path="/services/certificates" element={<Navigate to="/services/Certificates" replace />} />
        <Route path="/areas-we-cover" element={<Location />} />
        <Route path="/locations" element={<Navigate to="/areas-we-cover" replace />} />
        <Route path="/location" element={<Navigate to="/areas-we-cover" replace />} />
        <Route path="/Book Now" element={<BookNow />} />
        <Route path="/book-now" element={<Navigate to="/Book Now" replace />} />
        <Route path="/book now" element={<Navigate to="/Book Now" replace />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <SiteMetadata />
    </Router>
  );
};

export default Stack;
