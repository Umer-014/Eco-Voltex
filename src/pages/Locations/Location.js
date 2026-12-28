// /mnt/data/Location.js
import React, { useMemo, useState, useEffect, useRef } from "react";
import Header from "../../components/Header/Header.js";
import Footer from "../../components/Footer/Footer.js";
import PageImage from "../../components/Images/PageImage";

export default function LocationsPreview() {
  const [active, setActive] = useState("central");
  const [query, setQuery] = useState("");
  const [postcode, setPostcode] = useState("");
  const [pcResult, setPcResult] = useState(null);

  // New states for live postcode autocomplete suggestions
  const [pcSuggestions, setPcSuggestions] = useState([]);

  // Modal state
  const [modal, setModal] = useState({
    open: false,
    type: "found", // 'found' | 'not-found'
    title: "",
    message: "",
    region: "",
  });

  const contactHref = "/contact";
  const mapImageUrl =
    "https://res.cloudinary.com/dug1siluu/image/upload/v1798495051/Eco_Voltex_London_Coverage_Map_n5cbgs.png";

  const palette = {
    central: "#16a34a",
    north: "#0ea5e9",
    east: "#f59e0b",
    west: "#8b5cf6",
    se: "#ef4444",
    sw: "#22c55e",
    greater: "#14b8a6",
    counties: "#64748b",
  };

  // ------- Postcode coverage (expanded outward codes) -------
  // ------- Free Radar 20-Mile Radius Check + Live Autocomplete -------
  const handlePostcodeChange = async (e) => {
    const val = e.target.value;
    setPostcode(val);

    if (val.trim().length < 2) {
      setPcSuggestions([]);
      return;
    }

    try {
      const res = await fetch(
        `https://api.postcodes.io/postcodes/${encodeURIComponent(val.trim())}/autocomplete`,
      );
      const data = await res.json();

      if (data.status === 200 && data.result) {
        setPcSuggestions(data.result);
      } else {
        setPcSuggestions([]);
      }
    } catch (err) {
      setPcSuggestions([]);
    } finally {
    }
  };

  const selectPostcodeSuggestion = async (selectedPc) => {
    setPostcode(selectedPc);
    setPcSuggestions([]);

    try {
      const response = await fetch(
        `https://api.postcodes.io/postcodes/${encodeURIComponent(selectedPc)}`,
      );
      const data = await response.json();

      if (data.status !== 200 || !data.result) {
        openNotFoundModal(
          "Postcode Not Found",
          "We couldn't verify this postcode. Please check and try again.",
        );
        return;
      }

      const userLat = data.result.latitude;
      const userLon = data.result.longitude;

      // Central London base coordinates
      const baseLat = 51.5074;
      const baseLon = -0.1278;

      const R = 3958.8;
      const dLat = (userLat - baseLat) * (Math.PI / 180);
      const dLon = (userLon - baseLon) * (Math.PI / 180);
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(baseLat * (Math.PI / 180)) *
          Math.cos(userLat * (Math.PI / 180)) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2);
      const distance = R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));

      if (distance <= 20) {
        setPcResult({ status: "covered" });
        openFoundModal(
          "Service Area",
          `Great news! ${selectedPc} is within our service radar (${distance.toFixed(1)} miles away). Please contact us for the work.`,
        );
      } else {
        setPcResult({ status: "unknown" });
        openNotFoundModal(
          "Outside Standard Radar",
          `${selectedPc} is about ${distance.toFixed(1)} miles away, which is outside our standard service area. Please contact us to confirm availability.`,
        );
      }
    } catch (err) {
      console.error("Radar lookup failed", err);
      openNotFoundModal(
        "Error",
        "Could not verify postcode right now. Please try again later.",
      );
    }
  };

  // ------- Regions (for display + area search) -------
  const regions = useMemo(
    () => [
      {
        id: "central",
        title: "Central London",
        blurb:
          "Fast, precise, and discreet services for apartments, offices, and businesses in the heart of the city.",
        areas: [
          "Aldgate",
          "Bank",
          "Barbican",
          "Belgravia",
          "Bloomsbury",
          "Charing Cross",
          "Covent Garden",
          "Euston",
          "Farringdon",
          "Fitzrovia",
          "Holborn",
          "King's Cross",
          "Marylebone",
          "Mayfair",
          "Oxford Circus",
          "Paddington",
          "Soho",
          "South Bank",
          "St James's",
          "Strand",
          "Victoria",
          "Westminster",
        ],
      },
      {
        id: "north",
        title: "North & North-West London",
        blurb:
          "Trusted for residential upgrades, commercial installations, and 24/7 emergency call-outs across North and North-West London.",
        areas: [
          "Archway",
          "Arsenal",
          "Barnet",
          "Baker Street",
          "Brent Cross",
          "Camden Town",
          "Colindale",
          "Crouch End",
          "Cricklewood",
          "Edgware",
          "Edmonton",
          "Enfield",
          "Finchley",
          "Finsbury Park",
          "Golders Green",
          "Gospel Oak",
          "Hampstead",
          "Harringay",
          "Harrow",
          "Hendon",
          "Highbury",
          "Highgate",
          "Holloway",
          "Islington",
          "Kentish Town",
          "Kilburn",
          "Mill Hill",
          "Muswell Hill",
          "Palmers Green",
          "Park Royal",
          "Seven Sisters",
          "Southgate",
          "Stoke Newington",
          "Tottenham",
          "Wembley",
          "West Hampstead",
          "Winchmore Hill",
          "Wood Green",
        ],
      },
      {
        id: "east",
        title: "East London",
        blurb:
          "Modern, energy-saving installations and reliable electrical maintenance for homes and businesses across East London.",
        areas: [
          "Aldgate East",
          "Beckton",
          "Bethnal Green",
          "Bow",
          "Canning Town",
          "Canary Wharf",
          "Chadwell Heath",
          "Clapton",
          "Dagenham",
          "East Ham",
          "Forest Gate",
          "Hackney",
          "Homerton",
          "Hoxton",
          "Ilford",
          "Leyton",
          "Leytonstone",
          "Limehouse",
          "Manor Park",
          "Mile End",
          "Newham",
          "Old Street",
          "Plaistow",
          "Poplar",
          "Shoreditch",
          "Stepney",
          "Stratford",
          "Tower Hamlets",
          "Tower Hill",
          "Upton Park",
          "Walthamstow",
          "Wanstead",
          "Wapping",
          "West Ham",
          "Whitechapel",
          "Woodford",
        ],
      },
      {
        id: "west",
        title: "West London",
        blurb:
          "Premium, high-standard electrical services for West London’s homes, businesses, and landmarks.",
        areas: [
          "Acton",
          "Bayswater",
          "Brentford",
          "Chiswick",
          "Ealing",
          "Ealing Broadway",
          "Edgware Road",
          "Greenford",
          "Gunnersbury",
          "Hammersmith",
          "Hanwell",
          "Holland Park",
          "Hounslow",
          "Isleworth",
          "Kensal Rise",
          "Kensington",
          "Kew",
          "Knightsbridge",
          "Ladbroke Grove",
          "Lancaster Gate",
          "Maida Vale",
          "Notting Hill",
          "Northfields",
          "Northolt",
          "Paddington",
          "Perivale",
          "Richmond",
          "Shepherd’s Bush",
          "Southall",
          "Uxbridge",
          "West Drayton",
          "West Ealing",
          "White City",
        ],
      },
      {
        id: "se",
        title: "South-East London",
        blurb:
          "Expert electrical solutions for residential and commercial properties across South-East London.",
        areas: [
          "Abbey Wood",
          "Beckenham",
          "Bellingham",
          "Bermondsey",
          "Blackheath",
          "Brockley",
          "Bromley",
          "Camberwell",
          "Catford",
          "Charlton",
          "Crystal Palace",
          "Deptford",
          "Dulwich",
          "Elephant & Castle",
          "Eltham",
          "Forest Hill",
          "Greenwich",
          "Hither Green",
          "Kidbrooke",
          "Lee",
          "Lewisham",
          "London Bridge",
          "New Cross",
          "Nunhead",
          "Orpington",
          "Peckham",
          "Penge",
          "Plumstead",
          "Sidcup",
          "Southwark",
          "Surrey Quays",
          "Sydenham",
          "Thamesmead",
          "Waterloo",
          "Welling",
          "Woolwich",
        ],
      },
      {
        id: "sw",
        title: "South-West London",
        blurb:
          "From riverside apartments to commercial hubs, we provide fast, reliable services with a focus on sustainability and safety.",
        areas: [
          "Balham",
          "Barnes",
          "Battersea",
          "Brixton",
          "Chelsea",
          "Clapham",
          "Colliers Wood",
          "Earls Court",
          "Earlsfield",
          "Fulham",
          "Hampton",
          "Hampton Wick",
          "Kew Bridge",
          "Kingston upon Thames",
          "Mitcham",
          "Morden",
          "New Malden",
          "Nine Elms",
          "Parsons Green",
          "Putney",
          "Richmond",
          "Roehampton",
          "Southfields",
          "Stockwell",
          "Streatham",
          "Surbiton",
          "Tooting",
          "Vauxhall",
          "Wandsworth",
          "Wimbledon",
        ],
      },
      {
        id: "greater",
        title: "Greater London",
        blurb:
          "Extending our expertise to Greater London — the same professional service just outside the city centre.",
        areas: [
          "Bromley (borough-wide)",
          "Croydon",
          "Edgware (edge NW)",
          "Hayes",
          "Heathrow",
          "Hillingdon",
          "Hounslow (borough-wide)",
          "Ickenham",
          "Ilford (Redbridge)",
          "Isleworth",
          "Northolt",
          "Pinner",
          "Ruislip",
          "Sidcup",
          "Sutton",
          "Twickenham",
          "Watford",
          "Wembley",
          "Worcester Park",
        ],
      },
      {
        id: "counties",
        title: "Surrounding Areas & Counties",
        blurb:
          "We also serve neighbouring counties with the same eco-friendly, professional approach.",
        areas: [
          "Surrey — Guildford, Epsom, Weybridge, Walton-on-Thames, Esher",
          "Berkshire — Reading, Slough, Windsor, Ascot",
          "Hampshire — Basingstoke, Farnborough, Aldershot",
          "Essex — Romford, Brentwood, Chigwell, Loughton",
          "Kent — Dartford, Sevenoaks, Orpington borders",
          "Hertfordshire — Watford, Bushey, Borehamwood",
        ],
      },
    ],
    [],
  );

  const allAreas = useMemo(
    () =>
      regions.flatMap((r) =>
        r.areas.map((a) => ({ area: a, region: r.title, id: r.id })),
      ),
    [regions],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allAreas
      .filter(({ area }) => area.toLowerCase().includes(q))
      .slice(0, 40);
  }, [query, allAreas]);

  // --- Modal helpers
  const openFoundModal = (
    region,
    prefixMessage = "We found your area in this region.",
  ) => {
    setModal({
      open: true,
      type: "found",
      title: "Area Found",
      message: `${prefixMessage} Please contact us for the work.`,
      region,
    });
  };
  const openNotFoundModal = (
    title = "Area Not Found",
    message = "We couldn’t find your area. Please contact us and we’ll confirm coverage right away.",
  ) => {
    setModal({
      open: true,
      type: "not-found",
      title,
      message,
      region: "",
    });
  };
  const closeModal = () => setModal((m) => ({ ...m, open: false }));

  // Press Enter inside the area search to trigger modal if no results
  const areaInputRef = useRef(null);
  const onAreaKeyDown = (e) => {
    if (e.key === "Enter") {
      if (filtered.length > 0) {
        const first = filtered[0];
        setActive(first.id);
        document
          .getElementById(`region-${first.id}`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        openFoundModal(
          first.region,
          `We found your area (${first.area}) in this region.`,
        );
      } else {
        openNotFoundModal(
          "Area Not Found",
          "We couldn’t find a match. Please contact us and we’ll confirm right away.",
        );
      }
    }
  };

  return (
    <>
      <Header />

      <div className="ev-wrap">
        <style>{styles(palette)}</style>

        {/* HERO GRID */}
        <header className="hero">
          <div className="hero-grid">
            <div className="hero-left">
              <h1>Proudly Serving London & Surrounding Areas</h1>
              <p>
                Eco Voltex delivers reliable, professional, and sustainable
                electrical solutions across Greater London and neighbouring
                counties. Our certified electricians are ready to power your
                projects with precision — wherever you are.
              </p>

              {/* Area search */}
              <div className="search">
                <label htmlFor="area-search">Find Your Area</label>
                <input
                  id="area-search"
                  type="text"
                  inputMode="search"
                  placeholder="Type a borough, town, or landmark (e.g. Upton Park, Uxbridge, Southall)"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onAreaKeyDown}
                  aria-autocomplete="list"
                  aria-controls="results"
                  ref={areaInputRef}
                />
                {query && (
                  <div
                    id="results"
                    className="search-results"
                    role="listbox"
                    aria-label="Area suggestions"
                  >
                    {filtered.length === 0 ? (
                      <div className="empty">
                        No matches found.{" "}
                        <strong>
                          If you don’t see your area, please contact our team.
                        </strong>
                        <div className="inline-actions">
                          <a
                            className="btn ghost"
                            href="mailto:info@ecovoltex.co.uk"
                          >
                            Email Us
                          </a>
                          <a className="btn ghost" href="tel:07930558824">
                            Call 07930 558824
                          </a>
                          <button
                            className="btn ghost"
                            type="button"
                            onClick={() => openNotFoundModal()}
                          >
                            Open Contact Dialog
                          </button>
                        </div>
                      </div>
                    ) : (
                      filtered.map((item, i) => (
                        <button
                          key={`${item.area}-${i}`}
                          className="result"
                          type="button"
                          role="option"
                          aria-selected="false"
                          onClick={() => {
                            setActive(item.id);
                            document
                              .getElementById(`region-${item.id}`)
                              ?.scrollIntoView({
                                behavior: "smooth",
                                block: "start",
                              });
                            openFoundModal(
                              item.region,
                              `We found your area (${item.area}) in this region.`,
                            );
                          }}
                        >
                          <span className="area">{item.area}</span>
                          <span className="region">{item.region}</span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Postcode checker with live autocomplete suggestions */}
              <div className="postcode" style={{ position: "relative" }}>
                <label htmlFor="pc">Or Check by Postcode</label>
                <div className="pc-row">
                  <input
                    id="pc"
                    type="text"
                    placeholder="e.g. E13 9AB"
                    value={postcode}
                    autoComplete="postal-code"
                    inputMode="text"
                    onChange={handlePostcodeChange}
                  />
                  <button
                    className="btn"
                    type="button"
                    onClick={() => selectPostcodeSuggestion(postcode)}
                  >
                    Check Coverage
                  </button>
                </div>

                {/* Live Suggestions Dropdown */}
                {pcSuggestions.length > 0 && (
                  <div className="search-results" style={{ top: "82px" }}>
                    {pcSuggestions.map((item, idx) => (
                      <button
                        key={idx}
                        className="result"
                        type="button"
                        onClick={() => selectPostcodeSuggestion(item)}
                      >
                        <span className="area">{item}</span>
                        <span className="region">Select to verify</span>
                      </button>
                    ))}
                  </div>
                )}

                {pcResult && (
                  <div className={`pc-result ${pcResult.status}`}>
                    {pcResult.status === "covered" && (
                      <span>Within service range.</span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <figure className="hero-map">
              <PageImage
                src={mapImageUrl}
                alt="Eco Voltex coverage map of Greater London and nearby counties with service regions"
                loading="eager"
                decoding="async"
                priority
                width="1774"
                height="887"
                sizes="(max-width: 900px) 100vw, 45vw"
              />
            </figure>
          </div>
        </header>

        <main className="container">
          {regions.map((r) => (
            <section key={r.id} id={`region-${r.id}`} className="accordion">
              <button
                className={`accordion-title ${active === r.id ? "open" : ""}`}
                onClick={() => setActive(active === r.id ? null : r.id)}
                aria-expanded={active === r.id}
                style={{ borderLeftColor: palette[r.id] }}
              >
                <span className="dot" style={{ background: palette[r.id] }} />
                {r.title}
                <span className="chev" aria-hidden>
                  ▾
                </span>
              </button>
              <div
                className={`accordion-panel ${active === r.id ? "show" : ""}`}
              >
                <p className="blurb">{r.blurb}</p>
                <ul className="grid">
                  {r.areas.map((a) => (
                    <li
                      key={a}
                      className="chip"
                      style={{ borderColor: palette[r.id] }}
                    >
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </main>

        {/* Modal dialog */}
        {modal.open && (
          <Modal onClose={closeModal}>
            <div className="modal-header">
              <h3>{modal.title}</h3>
            </div>
            <div className="modal-body">
              <p>{modal.message}</p>
              {modal.region && (
                <p className="modal-region">
                  <strong>Region:</strong> {modal.region}
                </p>
              )}
            </div>
            <div className="modal-footer">
              <a className="btn" href={contactHref}>
                Contact Us
              </a>
              <button className="btn ghost" type="button" onClick={closeModal}>
                Cancel
              </button>
            </div>
          </Modal>
        )}
      </div>

      <Footer />
    </>
  );
}

/** Accessible modal with focus trap */
function Modal({ children, onClose }) {
  const cardRef = useRef(null);
  const prevFocus = useRef(null);

  useEffect(() => {
    prevFocus.current = document.activeElement;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const f = cardRef.current?.querySelectorAll(
          'a,button,input,textarea,select,[tabindex]:not([tabindex="-1"])',
        );
        if (!f || !f.length) return;
        const first = f[0],
          last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    setTimeout(
      () => cardRef.current?.querySelector("a,button,[tabindex]")?.focus(),
      0,
    );
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prevFocus.current && prevFocus.current.focus?.();
    };
  }, [onClose]);

  return (
    <div className="ev-modal" role="dialog" aria-modal="true">
      <style>{modalStyles}</style>
      <div className="ev-modal-backdrop" onClick={onClose} />
      <div className="ev-modal-card" role="document" ref={cardRef}>
        {children}
      </div>
    </div>
  );
}

/* Inline styles for this page component */
function styles(palette) {
  return `
  :root { --text:#111827; --muted:#4b5563; --line:#e5e7eb; --bg:#f6faf7; --chip:#ffffff; }
  * { box-sizing: border-box; }
  .ev-wrap { font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif; color: var(--text); }

  .hero { padding: 40px 16px 28px; background: linear-gradient(180deg, #f0fdf4 0%, #ffffff 60%); }
  .hero-grid { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 28px; align-items: center; }
  .hero-left { text-align: left; }
  .hero h1 { margin: 0 0 10px; font-size: clamp(28px, 4vw, 42px); font-weight: 800; letter-spacing: -0.02em; }
  .hero p { margin: 0 0 12px; max-width: 900px; color: var(--muted); font-size: clamp(16px, 2.4vw, 18px); }

  .hero-map { margin: 0; width: 100%; max-width: 620px; justify-self: end; }
  .hero-map img { width: 100%; height: auto; max-height: 440px; display: block; object-fit: contain; object-position: center; }

  .search { margin-top: 16px; position: relative; text-align: left; }
  .search label { display: block; font-size: 13px; color: var(--muted); margin-bottom: 6px; }
  .search input { width: 100%; padding: 14px; border: 1px solid var(--line); border-radius: 14px; font-size: 16px; outline: none; background: #fff; }
  .search input:focus { border-color: ${palette.central}; box-shadow: 0 0 0 4px rgba(22,163,74,0.15); }
  .search-results { position: absolute; top: 82px; left: 0; right: 0; background: #fff; border: 1px solid var(--line); border-radius: 14px; box-shadow: 0 16px 32px rgba(0,0,0,0.08); padding: 8px; max-height: 360px; overflow: auto; z-index: 10; }
  .search-results .empty { padding: 12px; color: var(--muted); font-size: 14px; }
  .inline-actions { margin-top: 8px; display: flex; gap: 8px; flex-wrap: wrap; }
  .result { width: 100%; text-align: left; display: flex; justify-content: space-between; gap: 12px; border: none; background: transparent; padding: 10px 12px; border-radius: 10px; font-size: 15px; cursor: pointer; }
  .result:hover { background: #f0fdf4; }
  .result .area { font-weight: 600; }
  .result .region { color: var(--muted); font-size: 13px; }

  .postcode { margin-top: 18px; text-align: left; }
  .postcode label { display: block; font-size: 13px; color: var(--muted); margin-bottom: 6px; }
  .pc-row { display: grid; grid-template-columns: 1fr auto; gap: 8px; }
  .pc-row input { padding: 14px; border: 1px solid var(--line); border-radius: 14px; font-size: 16px; }
  .btn { padding: 12px 16px; border-radius: 12px; border: 1px solid ${palette.central}; background: ${palette.central}; color: #fff; font-weight: 700; cursor: pointer; }
  .btn.ghost { background: transparent; color: ${palette.central}; border-color: ${palette.central}; }
  .btn:hover { filter: brightness(0.95); }
  .link { background: none; border: none; color: ${palette.central}; font-weight: 700; cursor: pointer; margin-left: 6px; }

  .pc-result { margin-top: 10px; font-size: 14px; }
  .pc-result.invalid { color: #b91c1c; }
  .pc-result.unknown { color: #92400e; }
  .pc-result.covered { color: #065f46; }

  .container { max-width: 1120px; margin: 0 auto; padding: 32px 16px 64px; }

  .accordion { border: 1px solid var(--line); border-radius: 18px; margin-bottom: 16px; overflow: hidden; background: #fff; }
  .accordion-title { width: 100%; padding: 16px 18px; font-size: 18px; font-weight: 800; text-align: left; background: #fff; border: none; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 12px; cursor: pointer; border-left: 6px solid transparent; }
  .accordion-title:hover { background: #f9fafb; }
  .accordion-title.open { border-bottom: 1px solid var(--line); }
  .dot { width: 12px; height: 12px; border-radius: 999px; }
  .chev { transition: transform .25s ease; }
  .accordion-title.open .chev { transform: rotate(180deg); }

  .accordion-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .25s ease; }
  .accordion-panel.show { grid-template-rows: 1fr; }
  .accordion-panel > * { overflow: hidden; }
  .blurb { padding: 14px 18px 0; color: var(--muted); }

  .grid { list-style: none; margin: 10px 0 18px; padding: 0 12px 16px; display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 10px; }
  .chip { background: #fff; padding: 10px 12px; border: 1px solid var(--line); border-radius: 999px; text-align: center; font-size: 14px; }

  .mini-footer { text-align: center; padding: 28px 12px; color: var(--muted); }

  /* Mobile tweaks */
  @media (max-width: 900px) {
    .hero-grid { grid-template-columns: 1fr; gap: 18px; }
    .search-results { top: 78px; }
    .pc-row { grid-template-columns: 1fr; }
  }
  `;
}

const modalStyles = `
.ev-modal { position: fixed; inset: 0; z-index: 50; }
.ev-modal-backdrop { position: absolute; inset: 0; background: rgba(0,0,0,0.45); }
.ev-modal-card {
  position: relative;
  max-width: 560px;
  margin: 10vh auto 0;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 24px 48px rgba(0,0,0,0.2);
  padding: 18px;
  display: grid;
  gap: 12px;
}
.modal-header h3 { margin: 0; font-size: 20px; font-weight: 800; }
.modal-body p { margin: 0 0 6px; color: #374151; }
.modal-region { color: #111827; }
.modal-footer { display: flex; gap: 10px; justify-content: flex-end; margin-top: 8px; }
.modal-footer .btn { padding: 10px 14px; border-radius: 10px; }
.modal-footer .btn.ghost { border: 1px solid #e5e7eb; color: #111827; }
`;
