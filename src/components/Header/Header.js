import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import PageImage from "../Images/PageImage";
import { Drawer, List, ListItem, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import "./header.css";

const services = [
  {
    to: "/services/Electrical-Installation-Maintenance",
    label: "Electrical Installation & Maintenance",
  },
  { to: "/services/Emergency-Electrical", label: "Emergency Electrical Services" },
  { to: "/services/Emergency-Call-Out", label: "24/7 Emergency Call-Out" },
  { to: "/services/EV-Charging", label: "EV Charger Installation" },
  { to: "/services/Fire-alarms", label: "Fire Alarm Systems" },
  { to: "/services/CCTV", label: "CCTV & Security Systems" },
  { to: "/services/PAT-testing", label: "PAT Testing" },
  { to: "/services/Certificates", label: "Certificates & Compliance" },
  { to: "/services/IT-Digital-Services", label: "IT & Digital Services" },
];

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About Us" },
  { to: "/areas-we-cover", label: "Areas We Cover" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
  { to: "/feedback", label: "Feedback" }
];

const Header = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerDropdownOpen, setDrawerDropdownOpen] = useState(false);

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const toggleDrawerDropdown = () => setDrawerDropdownOpen(!drawerDropdownOpen);
  const toggleDrawer = (open) => setDrawerOpen(open);

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo" aria-label="Eco Voltex home">
          <PageImage
            src="/eco-voltex-header-logo.svg"
            alt="Eco Voltex – Professional Electrical Contractors"
            className="logo-image"
            priority
          />
        </Link>

        {/* Mobile Menu Button */}
        <IconButton className="menu-toggle" onClick={() => toggleDrawer(true)} aria-label="Open navigation menu">
          <MenuIcon style={{ color: "white" }} />
        </IconButton>

        {/* Mobile Navigation Drawer */}
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={() => toggleDrawer(false)}
        >
          <List className="drawer">
            {navItems.slice(0, 2).map((item) => (
              <ListItem
                key={item.to}
                style={{ width: "300px" }}
                onClick={() => toggleDrawer(false)}
              >
                <NavLink to={item.to} end={item.end} className="nav-link">
                  {item.label}
                </NavLink>
              </ListItem>
            ))}

            <ListItem onClick={toggleDrawerDropdown} className="drawer-dropdown-item">
              <button className="nav-link dropdown-toggle" type="button">Services</button>
              <div className={`dropdown-menu ${drawerDropdownOpen ? "show" : ""}`}>
                {services.map((service) => (
                  <NavLink
                    key={service.to}
                    to={service.to}
                    className="dropdown-item"
                    onClick={() => toggleDrawer(false)}
                  >
                    {service.label}
                  </NavLink>
                ))}
              </div>
            </ListItem>

            {navItems.slice(2).map((item) => (
              <ListItem key={item.to} onClick={() => toggleDrawer(false)}>
                <NavLink to={item.to} className="nav-link">
                  {item.label}
                </NavLink>
              </ListItem>
            ))}
            <ListItem onClick={() => toggleDrawer(false)}>
              <NavLink to="/Book Now" className="nav-link drawer-cta">
                Book Now
              </NavLink>
            </ListItem>
          </List>
        </Drawer>

        {/* Desktop Navigation */}
        <nav className="nav">
          <ul className="nav-links">
            {navItems.slice(0, 2).map((item) => (
              <li className="nav-item" key={item.to}>
                <NavLink to={item.to} end={item.end} className="nav-link">
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-item dropdown">
              <button
                onClick={toggleDropdown}
                className="nav-link dropdown-toggle"
                type="button"
              >
                Services
              </button>
              {dropdownOpen && (
                <div className="dropdown-menu">
                  {services.map((service) => (
                    <NavLink key={service.to} to={service.to} className="dropdown-item">
                      {service.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </li>

            {navItems.slice(2).map((item) => (
              <li className="nav-item" key={item.to}>
                <NavLink to={item.to} className="nav-link">
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-item">
              <NavLink to="/Book Now" className="nav-link nav-link--cta">
                Book Now
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
