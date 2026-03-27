import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle } from "lucide-react";
import React from "react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "snackzone";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer style={{ backgroundColor: "#4B2A16" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/assets/generated/snackzone-logo-transparent.dim_200x200.png"
                alt="SnackZone"
                className="w-10 h-10 object-contain"
              />
              <span className="text-xl font-bold">
                <span style={{ color: "#FFF7EE" }}>Snack</span>
                <span style={{ color: "#F28A1A" }}>Zone</span>
              </span>
            </div>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: "#C9A07A" }}
            >
              Cravings Delivered Fresh &amp; Fast 🍿
              <br />
              India&rsquo;s favourite online snack store.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border flex items-center justify-center transition-all hover:bg-white/10"
                style={{ borderColor: "#6A432A", color: "#C9A07A" }}
                data-ocid="footer.link"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border flex items-center justify-center transition-all hover:bg-white/10"
                style={{ borderColor: "#6A432A", color: "#C9A07A" }}
                data-ocid="footer.link"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          <div>
            <h3
              className="text-sm font-bold uppercase tracking-widest mb-5"
              style={{ color: "#F3E1C9" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Home", to: "/" as const },
                { label: "Contact", to: "/contact" as const },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors hover:text-snack-orange"
                    style={{ color: "#C9A07A" }}
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {[
                { label: "Shop", href: "/#products" },
                { label: "Offers", href: "/#offers" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors hover:text-snack-orange"
                    style={{ color: "#C9A07A" }}
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className="text-sm font-bold uppercase tracking-widest mb-5"
              style={{ color: "#F3E1C9" }}
            >
              Info
            </h3>
            <ul className="space-y-3">
              {[
                "About Us",
                "Privacy Policy",
                "Terms & Conditions",
                "Refund Policy",
              ].map((item) => (
                <li key={item}>
                  <span
                    className="text-sm cursor-pointer transition-colors hover:text-snack-orange"
                    style={{ color: "#C9A07A" }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className="text-sm font-bold uppercase tracking-widest mb-5"
              style={{ color: "#F3E1C9" }}
            >
              Stay Updated
            </h3>
            <p className="text-sm mb-4" style={{ color: "#C9A07A" }}>
              Get the latest deals in your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2.5 rounded-xl text-sm focus:outline-none"
                style={{
                  backgroundColor: "#6A432A",
                  color: "#F3E1C9",
                  border: "none",
                }}
                data-ocid="footer.input"
              />
              <button
                type="button"
                className="btn-orange px-4 py-2.5 text-xs"
                data-ocid="footer.submit_button"
              >
                GO
              </button>
            </div>
          </div>
        </div>

        <div
          className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderColor: "#6A432A" }}
        >
          <p className="text-xs" style={{ color: "#C9A07A" }}>
            &copy; {year} SnackZone. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "#8A6040" }}>
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: "#C9A07A" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
