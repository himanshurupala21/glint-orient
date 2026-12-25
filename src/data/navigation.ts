export interface NavItem {
  label: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Quality", href: "/quality" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  company: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Manufacturing", href: "/manufacturing" },
    { label: "Quality Assurance", href: "/quality" },
    { label: "OEM & Private Label", href: "/oem" },
  ],
  support: [
    { label: "Request a Quote", href: "/quote" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
  categories: [
    { label: "Standard Covers", href: "/products?category=standard" },
    { label: "Premium Covers", href: "/products?category=premium" },
    { label: "Soft Close Seats", href: "/products?category=soft-close" },
    { label: "Heavy Duty Seats", href: "/products?category=heavy-duty" },
    { label: "Designer Covers", href: "/products?category=designer" },
    { label: "Custom OEM Products", href: "/products?category=oem" },
  ],
};
