import { Bell, Twitter, Youtube } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Pricing", "Changelog", "API Docs"],
  Company: ["About", "Blog", "Careers", "Press"],
  Legal: ["Privacy", "Terms", "Cookie Policy", "Contact"],
};

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 mb-10">
          {/* Logo + tagline */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Bell className="w-4 h-4 text-bg" />
              </div>
              <span className="text-xl font-bold text-text">TrendAlert</span>
            </div>
            <p className="text-sm text-muted max-w-xs">
              Your niche trend scout — tracking YouTube and TikTok so you can create first.
            </p>
          </div>

          {/* Nav columns */}
          <div className="flex gap-16 flex-wrap">
            {Object.entries(footerLinks).map(([col, links]) => (
              <div key={col}>
                <h4 className="font-semibold text-sm mb-3">{col}</h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-muted hover:text-text transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} TrendAlert. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted hover:text-text transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="text-muted hover:text-text transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="#" className="text-muted hover:text-text transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.43 6.26 6.26 0 001.94-4.47 6.29 6.29 0 00-.46-3.34V8.73a8.33 8.33 0 004.87 1.55V7A4.85 4.85 0 0119.59 6.69z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}