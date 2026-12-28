import React from "react";
import { Link } from "react-router-dom";
import Header from "../../../components/Header/Header";
import Footer from "../../../components/Footer/Footer";
import PageImage from "../../../components/Images/PageImage";
import { Clock3, ShieldCheck, Zap, Flame, Camera, Power, ClipboardCheck, ArrowUpRight, AlertTriangle } from "lucide-react";
import "../CCTV/CCTV.css";
import "./EmergencyCallOut.css";

const emergencyTypes = [
  {
    icon: Zap,
    title: "Electrical faults",
    text: "Tripping circuits, burning smells, sparking accessories and suspected electrical faults. We can assess the issue and advise on making the area safe.",
  },
  {
    icon: Power,
    title: "Power failures",
    text: "Loss of power, partial outages and consumer unit trips affecting homes, HMOs, shops and workplaces.",
  },
  {
    icon: Flame,
    title: "Fire alarm issues",
    text: "Urgent enquiries about fire alarm faults, damaged devices, system alerts and equipment that needs inspection.",
  },
  {
    icon: Camera,
    title: "CCTV and security problems",
    text: "Camera, recorder or power faults affecting your security system. We will confirm the appropriate support before arranging a visit.",
  },
  {
    icon: ClipboardCheck,
    title: "Consumer unit concerns",
    text: "Repeated RCD or RCBO trips, damaged electrical equipment and concerns about a distribution board.",
  },
  {
    icon: ShieldCheck,
    title: "Other urgent site issues",
    text: "Tell us what has happened, where it has happened and whether people, property or business operations are at risk.",
  },
];

const steps = [
  ["Contact our team", "Tell us your location, the issue and whether there is an immediate safety concern."],
  ["Initial assessment", "We review the information, ask any necessary questions and confirm whether the issue is within our service scope."],
  ["Availability and quotation", "We explain the next available response, the call-out arrangement and any expected charges before proceeding."],
  ["Attendance and next steps", "Where a visit is agreed, the engineer assesses the issue, prioritises safety and explains any repair or follow-up work."],
];

export default function EmergencyCallOut() {
  return (
    <>
      <Header />
      <main className="cctv cctv--page ev-callout">
        <section className="cctv-section cctv-hero" aria-labelledby="callout-title">
          <div className="cctv-container cctv-grid cctv-grid-12 cctv-align-center">
            <div className="cctv-col-7">
              <p className="ev-callout-kicker"><Clock3 size={16} /> URGENT SUPPORT · LONDON & SURROUNDING AREAS</p>
              <h1 id="callout-title" className="cctv-h1">24/7 Emergency Call-Out Support</h1>
              <p className="cctv-hero-sub">
                When an unexpected fault disrupts your home or business, contact Eco Voltex.
                Tell us what has happened and our team will assess the issue, confirm availability
                and explain the next steps.
              </p>
              <ul className="cctv-hero-bullets">
                <li>Support enquiries for homes, HMOs and commercial premises</li>
                <li>Electrical faults, power failures and urgent site issues</li>
                <li>Clear communication about attendance, scope and charges</li>
              </ul>
              <div className="cctv-row cctv-hero-ctas">
                <Link to="/contact" className="cctv-btn cctv-btnPrimary">Request Emergency Assistance <ArrowUpRight size={17} /></Link>
                <Link to="/Book Now" className="cctv-btn cctv-btnOutline">Request a Booking</Link>
              </div>
              <p className="cctv-meta ev-callout-note">Response times and attendance are subject to location, engineer availability, the nature of the fault and confirmation by our team.</p>
            </div>
            <div className="cctv-col-5">
              <div className="cctv-figure ev-callout-visual">
                <PageImage
                  src="https://res.cloudinary.com/dug1siluu/image/upload/v1798488024/Eco_Voltex_24_7_Emergency_Response_sv1gyx.png"
                  alt="Eco Voltex 24/7 emergency call-out support for electrical faults, fire alarm issues, CCTV problems and power failures"
                  className="cctv-img"
                  loading="eager"
                  decoding="async"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <section className="cctv-section" aria-labelledby="callout-services-title">
          <div className="cctv-container">
            <div className="ev-callout-heading">
              <span className="ev-callout-kicker">HOW WE CAN HELP</span>
              <h2 id="callout-services-title" className="cctv-h2">What do you need urgent help with?</h2>
              <p>Choose the closest description when you contact us. If you are unsure, simply explain what you can see or hear.</p>
            </div>
            <div className="cctv-grid cctv-grid-3 ev-callout-types">
              {emergencyTypes.map(({ icon: Icon, title, text }) => (
                <article className="cctv-card ev-callout-type" key={title}>
                  <span className="ev-callout-icon"><Icon size={23} /></span>
                  <h3 className="cctv-h3">{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cctv-section cctv-soft" aria-labelledby="callout-process-title">
          <div className="cctv-container">
            <div className="ev-callout-heading">
              <span className="ev-callout-kicker">A CLEAR PROCESS</span>
              <h2 id="callout-process-title" className="cctv-h2">From your first call to the next steps</h2>
              <p>We aim to make urgent support straightforward, with clear information before any work is agreed.</p>
            </div>
            <ol className="ev-callout-steps">
              {steps.map(([title, text], index) => (
                <li className="ev-callout-step" key={title}>
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="cctv-section" aria-labelledby="callout-prep-title">
          <div className="cctv-container ev-callout-prep">
            <div>
              <span className="ev-callout-kicker">HELP US RESPOND</span>
              <h2 id="callout-prep-title" className="cctv-h2">What to tell us when you contact Eco Voltex</h2>
              <ul className="cctv-list ev-callout-checklist">
                <li>Your full address and postcode</li>
                <li>Whether the property is a home, HMO, shop, office or other site</li>
                <li>What has happened and when the issue started</li>
                <li>Any visible damage, alarms, loss of power or safety concerns</li>
                <li>Photos or a short video, if it is safe to take them</li>
              </ul>
            </div>
            <aside className="ev-callout-safety">
              <AlertTriangle size={25} />
              <h3>Immediate danger?</h3>
              <p>If there is a fire, smoke or an immediate threat to life, move to safety and call 999. Do not touch exposed live wiring or damaged electrical equipment. Only isolate the supply if it is safe to do so.</p>
            </aside>
          </div>
        </section>

        <section className="cctv-section cctv-soft" aria-labelledby="callout-related-title">
          <div className="cctv-container">
            <div className="ev-callout-heading">
              <span className="ev-callout-kicker">SPECIALIST SERVICE PAGES</span>
              <h2 id="callout-related-title" className="cctv-h2">Looking for a specific service?</h2>
            </div>
            <div className="cctv-grid cctv-grid-3">
              <Link className="cctv-card ev-callout-related" to="/services/Emergency-Electrical">
                <h3 className="cctv-h3">Emergency Electrical Services</h3>
                <p>More detail about electrical fault finding, make-safe work and emergency repairs.</p>
                <strong>View electrical service <ArrowUpRight size={16} /></strong>
              </Link>
              <Link className="cctv-card ev-callout-related" to="/services/Fire-alarms">
                <h3 className="cctv-h3">Fire Alarm Systems</h3>
                <p>Explore fire alarm installation, inspection, commissioning and maintenance.</p>
                <strong>View fire alarm service <ArrowUpRight size={16} /></strong>
              </Link>
              <Link className="cctv-card ev-callout-related" to="/services/CCTV">
                <h3 className="cctv-h3">CCTV & Security</h3>
                <p>Explore CCTV installation, recording, coverage planning and support.</p>
                <strong>View CCTV service <ArrowUpRight size={16} /></strong>
              </Link>
            </div>
          </div>
        </section>

        <section className="cctv-section ev-callout-final">
          <div className="cctv-container ev-callout-final-inner">
            <div>
              <span className="ev-callout-kicker">ECO VOLTEX · LONDON</span>
              <h2>Need urgent assistance?</h2>
              <p>Send us the details and we will confirm the appropriate next step and availability.</p>
            </div>
            <Link to="/contact" className="cctv-btn cctv-btnPrimary">Contact Our Team <ArrowUpRight size={17} /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
