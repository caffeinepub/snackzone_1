import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type React from "react";
import { useEffect, useState } from "react";
import { useCartContext } from "../context/CartContext";
import { useCart } from "../hooks/useQueries";

export function Header() {
  const { data: cartItems = [] } = useCart();
  const { openCart } = useCartContext();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [prevCount, setPrevCount] = useState(0);
  const [cartAnimate, setCartAnimate] = useState(false);
  const navigate = useNavigate();

  const cartCount = cartItems.reduce(
    (sum, item) => sum + Number(item.quantity),
    0,
  );

  useEffect(() => {
    if (cartCount !== prevCount) {
      setCartAnimate(true);
      setPrevCount(cartCount);
      const t = setTimeout(() => setCartAnimate(false), 450);
      return () => clearTimeout(t);
    }
  }, [cartCount, prevCount]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate({ to: "/", search: { q: search.trim() } });
      setSearch("");
    }
  };

  const navLinks = [
    { label: "Shop", href: "/#products" },
    { label: "Offers", href: "/#offers" },
    { label: "About", href: "/#about" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-snack"
          : "bg-[#FFF7EE]/90 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            to="/"
            className="flex items-center gap-2 flex-shrink-0"
            data-ocid="nav.link"
          >
            <img
              src="/assets/generated/snackzone-logo-transparent.dim_200x200.png"
              alt="SnackZone"
              className="w-10 h-10 object-contain"
            />
            <span className="text-xl font-bold" style={{ color: "#4A2C1A" }}>
              Snack<span style={{ color: "#F28A1A" }}>Zone</span>
            </span>
          </Link>

          <nav
            className="hidden md:flex items-center gap-8"
            data-ocid="nav.panel"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium transition-colors hover:text-snack-orange"
                style={{ color: "#6B5448" }}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/contact"
              className="text-sm font-medium transition-colors hover:text-snack-orange"
              style={{ color: "#6B5448" }}
              data-ocid="nav.link"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <form
              onSubmit={handleSearch}
              className="hidden sm:flex items-center"
            >
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "#6B5448" }}
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search snacks..."
                  className="pl-9 pr-4 py-2 text-sm rounded-full border bg-white/80 focus:outline-none focus:ring-2 focus:ring-snack-orange/40 w-40 lg:w-52"
                  style={{ borderColor: "#D4B896", color: "#4A2C1A" }}
                  data-ocid="header.search_input"
                />
              </div>
            </form>

            <motion.button
              type="button"
              onClick={openCart}
              className="relative flex items-center justify-center w-11 h-11 rounded-full text-white shadow-snack-card"
              style={{
                background: "linear-gradient(135deg, #F28A1A 0%, #D86A06 100%)",
              }}
              whileTap={{ scale: 0.92 }}
              data-ocid="cart.open_modal_button"
              aria-label="Open cart"
            >
              <ShoppingCart size={18} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: cartAnimate ? [1, 1.4, 0.85, 1] : 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-5 h-5 text-white text-xs font-bold rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#4A2C1A" }}
                  >
                    {cartCount > 9 ? "9+" : cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <button
              type="button"
              className="md:hidden p-2"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X size={22} style={{ color: "#4A2C1A" }} />
              ) : (
                <Menu size={22} style={{ color: "#4A2C1A" }} />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t"
            style={{ borderColor: "#EBC9A6" }}
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium py-1"
                  style={{ color: "#4A2C1A" }}
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium py-1"
                style={{ color: "#4A2C1A" }}
                data-ocid="nav.link"
              >
                Contact
              </Link>
              <form onSubmit={handleSearch} className="flex items-center mt-1">
                <div className="relative w-full">
                  <Search
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                    style={{ color: "#6B5448" }}
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search snacks..."
                    className="w-full pl-9 pr-4 py-2 text-sm rounded-full border focus:outline-none"
                    style={{ borderColor: "#D4B896", color: "#4A2C1A" }}
                    data-ocid="header.search_input"
                  />
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
