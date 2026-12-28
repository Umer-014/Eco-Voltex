import React, { useState, useEffect } from "react";
import PageImage from "../../components/Images/PageImage";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Slider from "react-slick";
import "./About.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../../components/touchPolyfill";

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 3200,
  pauseOnHover: true,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 2 } },
    { breakpoint: 720, settings: { slidesToShow: 1 } },
  ],
};


const AboutUsPage = () => {

    const [testimonials, setTestimonials] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
  
    // API Gateway Base URL configuration
    const API_BASE = process.env.REACT_APP_API_GATEWAY_URL ;
    const CLEAN_BASE = API_BASE.endsWith('/') ? API_BASE : `${API_BASE}/`;
  
    useEffect(() => {
      const fetchLiveFeedbacks = async () => {
        try {
          const response = await fetch(`${CLEAN_BASE}get-response`);
          const data = await response.json();
          if (response.ok) {
            const results = Array.isArray(data) ? data : data.feedbacks || [];
            setTestimonials(results);
          }
        } catch (error) {
          console.error("Failed to fetch live feedbacks for Hero section", error);
        } finally {
          setIsLoading(false);
        }
      };
  
      fetchLiveFeedbacks();
    }, [CLEAN_BASE]);
  

  const gridItems = [
    {
      title: "Certified Professionals",
      content:
        "Our team consists of fully certified, highly experienced electricians who specialise in both residential and commercial projects.",
    },
    {
      title: "Sustainability Focused",
      content:
        "At Eco Voltex, we strive to minimise environmental impact by offering energy-efficient solutions that save you money and reduce your carbon footprint.",
    },
    {
      title: "Timely & Reliable Service",
      content:
        "We understand the importance of deadlines. Our team ensures your project is completed on time without compromising on quality or safety.",
    },
    {
      title: "Tailored Solutions",
      content:
        "Every project is unique, and we offer customised solutions that cater to your specific needs and budget.",
    },
    {
      title: "24/7 Emergency Support",
      content:
        "Our engineers are available around the clock to respond quickly to urgent electrical issues, ensuring safety and minimal disruption.",
    },
    {
      title: "Full UK Compliance",
      content:
        "All our work complies with BS 7671 Wiring Regulations, IET Codes of Practice, and UK building standards, giving you total peace of mind.",
    },
  ];

  return (
    <>
      <Header />
      <main className="about max-wrap" role="main">
        <section className="about-hero" aria-labelledby="about-hero-title">
          <div className="about-hero__copy">
            <span className="about-hero__eyebrow">About Eco Voltex · London & surrounding areas</span>
            <h1 id="about-hero-title">Powering properties with <span>safer, smarter solutions.</span></h1>
            <p>Eco Voltex supports homeowners, landlords and businesses with electrical installation, inspection, fire safety, security, EV charging and practical digital solutions.</p>
            <div className="about-hero__actions">
              <a className="about-hero__button about-hero__button--primary" href="/contact">Discuss your project <span aria-hidden="true">→</span></a>
              <a className="about-hero__button about-hero__button--secondary" href="/services/electrical-installation-maintenance">Explore our services</a>
            </div>
            <div className="about-hero__proof">
              <span>Residential & commercial</span><span>Safety-led approach</span><span>Clear communication</span>
            </div>
          </div>
          <div className="about-hero__visual">
            <PageImage
              src="https://res.cloudinary.com/dug1siluu/image/upload/f_auto,q_auto/v1757342482/ChatGPT_Image_Sep_8_2025_07_33_54_PM_pkgwsr.png"
              alt="Eco Voltex electrical and property services"
              loading="eager"
              decoding="async"
              priority
            />
          </div>
        </section>
        <div className="about-intro-panel">
          <span className="about-section-kicker">Who we are</span>
          <h2>One team for essential property services.</h2>
          <p>Welcome to <strong>Eco Voltex</strong>, your partner for professional property electrical and technology services. We combine practical experience with a focus on safety, dependable workmanship and solutions suited to each property. From a single inspection to a wider commercial project, we aim to make the process clear from the first conversation through to completion.</p>
        </div>

        <section className="section" aria-labelledby="our-services">
          <h2 id="our-services" className="section__title">
            Our Services
          </h2>

          <div className="about-flex">
            <div className="about-flex__text">
              <p className="section__text">
                At{" "}
                <a href="/about" className="about__link">
                  <strong>Eco Voltex</strong>
                </a>
                , we power homes, businesses, and industries with safe,
                reliable, and future-ready electrical solutions. Every project
                is carried out in line with <strong>BS 7671 (IET Wiring Regulations)</strong> and UK
                building standards, ensuring the highest levels of safety and
                quality.
              </p>

              <div className="about-flex-mine">
                <section aria-labelledby="services-h3">
                  <h3 id="services-h3" className="visually-hidden">Services</h3>

                  <div className="services-group">
                    <h4 className="service-list__title_1">
                      <a href="/contact" className="about__link">
                        <strong>Homes</strong>
                      </a>
                    </h4>
                    <ul className="service-list">
                      <li className="list">Full and partial rewiring</li>
                      <li className="list">Bespoke lighting design and installation</li>
                      <li className="list">Smart home automation and system integration</li>
                      <li className="list">Safety inspections and Electrical Installation Condition Reports (EICRs)</li>
                      <li className="list">PAT Testing (Portable Appliance Testing)</li>
                      <li className="list">24/7 emergency call-out response for urgent issues</li>
                    </ul>
                  </div>

                  <div className="services-group">
                    <h4 className="service-list__title_2">
                      <a href="/contact" className="about__link">
                        <strong>Businesses</strong>
                      </a>
                    </h4>
                    <ul className="service-list">
                      <li className="list">EV charge point installations for homes</li>
                      <li className="list">Tailored electrical fit-outs and installations</li>
                      <li className="list">Planned and reactive maintenance programmes</li>
                      <li className="list">Energy management and sustainable power solutions</li>
                      <li className="list">Fire alarm systems, emergency lighting, and advanced security (CCTV, intruder alarms)</li>
                      <li className="list">Safety inspections and Electrical Installation Condition Reports (EICRs)</li>
                      <li className="list">PAT Testing (Portable Appliance Testing)</li>
                      <li className="list">24/7 emergency call-out response for urgent issues</li>
                    </ul>
                  </div>

                  <div className="services-group">
                    <h4 className="service-list__title_3">
                      <a href="/contact" className="about__link">
                        <strong>Industry</strong>
                      </a>
                    </h4>
                    <ul className="service-list">
                      <li className="list">Large-scale rewiring and industrial installations</li>
                      <li className="list">Custom electrical fit-outs for warehouses and factories</li>
                      <li className="list">Planned and reactive maintenance programmes</li>
                      <li className="list">Energy management and sustainable power systems</li>
                      <li className="list">Fire alarm systems, emergency lighting, and advanced security (CCTV, intruder alarms)</li>
                      <li className="list">PAT Testing (Portable Appliance Testing)</li>
                      <li className="list">24/7 emergency call-out response</li>
                    </ul>
                  </div>
                </section>

                <div className="about-flex__image">
                  <PageImage
                    src="https://res.cloudinary.com/dug1siluu/image/upload/f_auto,q_auto/v1757342482/ChatGPT_Image_Sep_8_2025_07_33_54_PM_pkgwsr.png"
                    alt="Eco Voltex Services"
                    loading="lazy"
                    decoding="async"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="certificates-compliance">
          <h2 id="certificates-compliance" className="section__title">
            Electrical Certificates & Compliance
          </h2>
          <p className="section__text">
            We provide electrical inspection, testing and certification
            services, including EICR reports and electrical installation
            certificates.{" "}
            <a href="/services/Certificates" className="about__link">
              Explore our Certificates & Compliance Services
            </a>
            {" "}to find the appropriate service for your property.
          </p>
        </section>

        <section className="section why-ev" aria-labelledby="why-choose-ev">
          <h2 id="why-choose-ev" className="section__title">Why Choose Eco Voltex?</h2>

          <div className="why-ev__wrap">
            <div className="why-ev__copy">
              <p className="why-ev__intro">
                At Eco Voltex, our roots are built on <strong>trust, expertise, and innovation</strong>. Every branch of
                our work is dedicated to powering your home or business the right way.
              </p>

              <div className="why-ev__grid" role="list">
                {gridItems.map((item, idx) => (
                  <article className="why-ev__card" role="listitem" key={idx} tabIndex={0}>
                    <h3>{item.title}</h3>
                    <p>{item.content}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="why-ev__media">
              <div className="why-ev__media-inner">
                <PageImage
                  src="https://res.cloudinary.com/dug1siluu/image/upload/f_auto,q_auto/v1757354106/ChatGPT_Image_Sep_8_2025_10_52_27_PM_krwpik.png"
                  alt="Engineer installing CCTV turret camera for Eco Voltex client"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="our-journey">
          <h2 id="our-journey" className="section__title">
            Our Journey
          </h2>
          <p className="section__text">
            <a href="/about" className="about__link">
              <strong>Eco Voltex</strong>
            </a>{" "}
            was founded in 2024 with a clear vision: to provide safe,
            reliable, and sustainable electrical solutions across the UK. From
            day one, we’ve focused on delivering quality services tailored to
            the needs of our clients. Over time, our reputation has grown
            stronger, built on trust, innovation, and energy-efficient
            practices. Today, we continue to expand our reach, supporting an
            ever-growing community of satisfied clients while shaping a smarter,
            more sustainable future.
          </p>
        </section>

        <section className="ev-testimonials" aria-labelledby="ev-testimonials-title">
        <div className="ev-shell">
          <div className="ev-section-head">
            <span className="ev-kicker">Client feedback</span>
            <h2 id="ev-testimonials-title">
              Trusted by homeowners, landlords and businesses.
            </h2>
          </div>

          {isLoading ? (
            <div className="text-center py-4">Loading real feedback...</div>
          ) : testimonials.length === 0 ? (
            <p className="text-center text-muted">No client reviews available yet.</p>
          ) : (
            <Slider className="ev-testimonials__slider" {...sliderSettings}>
              {testimonials.map((item, index) => (
                <article className="ev-testimonial" key={index}>
                  <div className="mb-2 text-warning">
                    {"⭐".repeat(Math.min(Number(item.rating) || 5, 5))}
                  </div>
                  <p>"{item.comment || item.feedback}"</p>
                  <div>
                    <strong>{item.name || item.clientName || "Valued Client"}</strong>
                    <span>Verified Customer</span>
                  </div>
                </article>
              ))}
            </Slider>
          )}
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
};

export default AboutUsPage;
