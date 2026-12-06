import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ClipboardCheck,
  FileCheck2,
  ShieldCheck,
  Zap,
  Flame,
  Lightbulb,
  Plug,
  Camera,
  Building2,
  CheckCircle2,
  Phone,
} from "lucide-react";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "./CertificatesPage.css";

const services = [
  {
    icon: ClipboardCheck,
    title: "Electrical Installation Condition Report (EICR)",
    tag: "Inspection & testing",
    description:
      "An inspection and test of the existing fixed electrical installation to assess its condition and identify damage, deterioration, defects or non-compliances that may affect safety.",
    points: [
      "Domestic and commercial properties",
      "Observations coded and explained in the report",
      "Clear recommendations for any remedial work",
    ],
  },
  {
    icon: FileCheck2,
    title: "Electrical Installation Certificate (EIC)",
    tag: "New installations and major alterations",
    description:
      "Electrical Installation Certificates for new electrical installations and qualifying additions or alterations, following the appropriate inspection and testing.",
    points: [
      "Inspection and testing of completed work",
      "Electrical test results and schedules",
      "Certification for the work covered by the certificate",
    ],
  },
  {
    icon: Plug,
    title: "Minor Electrical Installation Works Certificate",
    tag: "Minor additions and alterations",
    description:
      "Where appropriate, a Minor Electrical Installation Works Certificate records the inspection and testing of qualifying minor electrical work.",
    points: [
      "Additional points and minor circuit alterations",
      "Relevant inspection and test results",
      "Documentation matched to the work undertaken",
    ],
  },
  {
    icon: Zap,
    title: "Portable Appliance Testing (PAT)",
    tag: "Portable equipment",
    description:
      "Risk-based inspection and testing of portable electrical equipment to help duty-holders maintain safe equipment and keep suitable records.",
    points: [
      "Visual inspection and appropriate electrical tests",
      "Asset register and item results",
      "Clear records for workplace equipment",
    ],
  },
  {
    icon: Flame,
    title: "Fire Alarm Inspection & Certification",
    tag: "Fire detection and alarm systems",
    description:
      "Installation, inspection, testing and commissioning support for suitable fire detection and alarm systems, with documentation appropriate to the work completed.",
    points: [
      "System assessment and device checks",
      "Installation and commissioning documentation",
      "Maintenance and testing enquiries",
    ],
  },
  {
    icon: Lightbulb,
    title: "Emergency Lighting Inspection & Testing",
    tag: "Emergency escape lighting",
    description:
      "Inspection and testing of emergency lighting installations, with findings and records to help building operators manage ongoing system safety.",
    points: [
      "Functional testing and condition checks",
      "Records of findings and defects",
      "Advice on remedial requirements",
    ],
  },
  {
    icon: Camera,
    title: "CCTV & Security System Handover",
    tag: "Security installations",
    description:
      "Installation records and handover information for CCTV and associated security system works, based on the equipment and scope installed.",
    points: [
      "System and equipment details",
      "User handover and operating guidance",
      "Installation records where applicable",
    ],
  },
  {
    icon: Building2,
    title: "Commercial & Landlord Compliance Support",
    tag: "Property and facilities",
    description:
      "Practical support for landlords, managing agents and businesses that need to plan inspections, organise records and address electrical safety observations.",
    points: [
      "Single properties and multi-site portfolios",
      "Inspection planning and remedial quotations",
      "Clear documentation and communication",
    ],
  },
];

const standards = [
  {
    title: "BS 7671",
    text: "Requirements for Electrical Installations — the relevant requirements are considered for electrical installation work and certification.",
  },
  {
    title: "BS 5839",
    text: "Relevant parts of the standard are considered for fire detection and fire alarm system work, according to the building and system scope.",
  },
  {
    title: "BS 5266",
    text: "Relevant guidance is considered for emergency lighting inspection, testing and maintenance.",
  },
  
];

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article className="ev-cert-card">
      <div className="ev-cert-card__icon" aria-hidden="true">
        <Icon size={23} strokeWidth={1.8} />
      </div>
      <p className="ev-cert-card__tag">{service.tag}</p>
      <h3>{service.title}</h3>
      <p className="ev-cert-card__description">{service.description}</p>
      <ul>
        {service.points.map((point) => (
          <li key={point}>
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <Link
        className="ev-cert-card__link"
        to="/contact"
        aria-label={`Enquire about ${service.title}`}
      >
        Enquire about this service <ArrowRight size={17} />
      </Link>
    </article>
  );
}

export default function CertificatesPage() {
  return (
    <>
      <Header />

      <main className="ev-cert">
        <section className="ev-cert-hero">
          <div className="ev-cert-container ev-cert-hero__grid">
            <div className="ev-cert-hero__content">
              <p className="ev-cert-eyebrow">
                <ShieldCheck size={17} /> Electrical safety & documentation
              </p>

              <h1>
                Electrical Certificates
                <span> & Compliance Services</span>
              </h1>

              <p className="ev-cert-hero__lead">
                Clear inspection, testing and certification support for
                landlords, homeowners, commercial premises and property
                managers across London and surrounding areas.
              </p>

              <div className="ev-cert-hero__actions">
                <Link to="/contact" className="ev-cert-button ev-cert-button--primary">
                  Request a quotation <ArrowRight size={18} />
                </Link>
                <a href="tel:+447930558824" className="ev-cert-button ev-cert-button--secondary">
                  <Phone size={17} /> Call our team
                </a>
              </div>

              <div className="ev-cert-trust">
                <span><CheckCircle2 size={16} /> Clear reports</span>
                <span><CheckCircle2 size={16} /> Practical advice</span>
                <span><CheckCircle2 size={16} /> Domestic & commercial</span>
              </div>
            </div>

            <div className="ev-cert-hero-panel">
              <div className="ev-cert-hero-panel__top">
                <span className="ev-cert-hero-panel__symbol">
                  <FileCheck2 size={30} />
                </span>
                <span className="ev-cert-hero-panel__status">
                  Inspection · Testing · Records
                </span>
              </div>
              <h2>Know the condition of your installation.</h2>
              <p>
                Understand what has been inspected, what the results mean and
                what action may be required next.
              </p>
              <div className="ev-cert-hero-panel__rule" />
              <div className="ev-cert-hero-panel__item">
                <span>01</span>
                <div><strong>Assess</strong><small>Understand the property and scope</small></div>
              </div>
              <div className="ev-cert-hero-panel__item">
                <span>02</span>
                <div><strong>Inspect & test</strong><small>Carry out the relevant checks</small></div>
              </div>
              <div className="ev-cert-hero-panel__item">
                <span>03</span>
                <div><strong>Report & advise</strong><small>Explain findings and next steps</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="ev-cert-intro">
          <div className="ev-cert-container ev-cert-intro__inner">
            <div>
              <p className="ev-cert-kicker">Our services</p>
              <h2>Inspection, testing and certification for your property</h2>
            </div>
            <p>
              The correct report or certificate depends on the type of
              electrical work and the purpose of the inspection. We will
              discuss your requirements before confirming the appropriate
              service.
            </p>
          </div>
        </section>

        <section className="ev-cert-services">
          <div className="ev-cert-container">
            <div className="ev-cert-section-heading">
              <p className="ev-cert-kicker">What we can help with</p>
              <h2>Certificates & compliance services</h2>
              <p>
                Select a service to discuss your property, installation or
                project requirements with our team.
              </p>
            </div>

            <div className="ev-cert-grid">
              {services.map((service) => (
                <ServiceCard key={service.title} service={service} />
              ))}
            </div>
          </div>
        </section>

        <section className="ev-cert-standards">
          <div className="ev-cert-container">
            <div className="ev-cert-section-heading ev-cert-section-heading--light">
              <p className="ev-cert-kicker">Working to relevant requirements</p>
              <h2>Standards and technical guidance</h2>
              <p>
                The applicable requirements depend on the system, building,
                work undertaken and the purpose of the inspection.
              </p>
            </div>

            <div className="ev-cert-standards__grid">
              {standards.map((item) => (
                <article className="ev-cert-standard" key={item.title}>
                  <div className="ev-cert-standard__check">
                    <CheckCircle2 size={19} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <p className="ev-cert-standards__note">
              Certification is issued only where the work has been carried
              out and inspected by appropriately competent persons, and where
              the relevant certification requirements are met.
            </p>
          </div>
        </section>

        <section className="ev-cert-process">
          <div className="ev-cert-container ev-cert-process__grid">
            <div>
              <p className="ev-cert-kicker">A straightforward process</p>
              <h2>From your enquiry to clear documentation</h2>
              <p className="ev-cert-process__intro">
                We aim to make the process clear from the first conversation
                through to the report, certificate or recommended next steps.
              </p>
              <Link to="/contact" className="ev-cert-button ev-cert-button--primary">
                Discuss your requirements <ArrowRight size={18} />
              </Link>
            </div>

            <div className="ev-cert-steps">
              {[
                ["01", "Tell us what you need", "Share the property type, location and any existing reports."],
                ["02", "Confirm the scope", "We clarify the inspection or certification required and arrange a suitable visit."],
                ["03", "Inspection and testing", "The relevant checks are completed for the agreed scope."],
                ["04", "Receive your documentation", "We explain the findings and provide the appropriate records."],
              ].map(([number, title, description]) => (
                <div className="ev-cert-step" key={number}>
                  <span>{number}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>


        <section className="ev-cert-cta">
          <div className="ev-cert-container ev-cert-cta__inner">
            <div>
              <p className="ev-cert-kicker">Need an inspection or certificate?</p>
              <h2>Speak to Eco Voltex about your requirements.</h2>
              <p>
                Tell us about your property or project and we will help you
                identify the appropriate next step.
              </p>
            </div>
            <Link to="/contact" className="ev-cert-button ev-cert-button--light">
              Request a quotation <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
