import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

const footerLinks = [
  {
    title: "Company",
    links: [
      { name: "About Us" },
      { name: "Careers" },
      { name: "Blog" },
      { name: "Contact" },
    ],
  },
  {
    title: "Products",
    links: [
      { name: "Plans" },
      { name: "Features" },
      { name: "Pricing" },
      { name: "FAQ" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy" },
      { name: "Terms of Service" },
      { name: "Security" },
      { name: "Compliance" },
    ],
  },
];

const socialLinks = [
  { icon: <Facebook size={24} /> },
  { icon: <Twitter size={24} /> },
  { icon: <Instagram size={24} /> },
  { icon: <Linkedin size={24} /> },
];

const Footer = () => (
  <footer className="bg-[#212529] text-white py-10 px-4 md:px-12">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
      {footerLinks.map((section) => (
        <div key={section.title}>
          <h4 className="font-semibold text-lg mb-4">{section.title}</h4>
          <ul className="space-y-2">
            {section.links.map((link) => (
              <li key={link.name}>
                <button
                  className="hover:underline text-gray-300 cursor-pointer bg-transparent border-none p-0"
                  onClick={() => {}}
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="flex flex-col md:flex-row items-center justify-between border-t border-gray-700 pt-6">
      <span className="mb-4 md:mb-0 text-gray-400">
        &copy; {new Date().getFullYear()} Rcrypt. All rights reserved.
      </span>
      <div className="flex gap-6">
        {socialLinks.map((social, idx) => (
          <button
            key={idx}
            className="hover:text-blue-400 transition bg-transparent border-none p-0 cursor-pointer"
            onClick={() => {}}
          >
            {social.icon}
          </button>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
