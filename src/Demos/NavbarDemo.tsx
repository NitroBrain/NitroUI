import React from "react";
import Navbar from "../components/Navbar/Navbar.tsx";

const navItems = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const NavbarDemo: React.FC = () => {
  return (
    <div className="p-4 min-h-screen flex flex-col gap-5">
      <Navbar
        items={navItems}
        variant="primary"
        logo={<span className="text-xl font-bold text-black">Bro UI</span>}
        search
        userMenu={<img src="/user.jpg" alt="User" className="w-8 h-8 rounded-full" />}
      />
      <Navbar
        items={navItems}
        variant="info"
        logo={<span className="text-xl font-bold text-white">Bro UI</span>}
        userMenu={<img src="/user.jpg" alt="User" className="w-8 h-8 rounded-full" />}
      />
    </div>
  );
};

export default NavbarDemo;
