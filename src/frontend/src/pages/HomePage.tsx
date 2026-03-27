import { ChevronRight, Flame, Leaf, Package, Zap } from "lucide-react";
import { motion } from "motion/react";
import React, { useRef, useState } from "react";
import { toast } from "sonner";
import { ProductCategory } from "../backend";
import { StarRating } from "../components/StarRating";
import {
  useAddToCart,
  useComboDeals,
  useProductCatalog,
  useRecentReviews,
} from "../hooks/useQueries";
import type { Product } from "../hooks/useQueries";
import { getCategoryImage, getProductRating } from "../utils/imageMap";

const CATEGORIES = [
  {
    key: ProductCategory.ChipsNamkeen,
    label: "Chips & Namkeen",
    image: "/assets/generated/cat-chips.dim_400x300.jpg",
    icon: <Flame size={16} />,
  },
  {
    key: ProductCategory.SweetSnacks,
    label: "Sweet Snacks",
    image: "/assets/generated/cat-sweet.dim_400x300.jpg",
    icon: <Package size={16} />,
  },
  {
    key: ProductCategory.HealthySnacks,
    label: "Healthy Snacks",
    image: "/assets/generated/cat-healthy.dim_400x300.jpg",
    icon: <Leaf size={16} />,
  },
  {
    key: ProductCategory.StreetStyle,
    label: "Street Style",
    image: "/assets/generated/cat-street.dim_400x300.jpg",
    icon: <Zap size={16} />,
  },
];

const STATS = [
  { num: "100+", label: "Flavors" },
  { num: "50K+", label: "Happy Customers" },
  { num: "1-Day", label: "Delivery" },
];

const FALLBACK_REVIEWS = [
  {
    name: "Priya Sharma",
    rating: 5,
    comment:
      "Absolutely love the variety here! The masala chips are to die for, and they arrived super fresh. Will definitely order again!",
  },
  {
    name: "Rahul Verma",
    rating: 5,
    comment:
      "Best healthy snack subscription I've tried. The roasted almonds and quinoa bars are amazing. Great packaging too!",
  },
  {
    name: "Ananya Patel",
    rating: 4,
    comment:
      "The Diwali combo was a total hit at our gathering. Everyone loved the mix of sweet and savory options. Fast delivery!",
  },
];

const FALLBACK_COMBOS = [
  {
    name: "Diwali Snack Box",
    description:
      "Celebrate with 8 premium snacks: chips, namkeen, chocolates & more. Perfect festive gift!",
    originalPrice: BigInt(59900),
    dealPrice: BigInt(39900),
    imageUrl: "/assets/generated/combo-box.dim_600x400.jpg",
  },
  {
    name: "Party Mix Combo",
    description:
      "Everything you need for the perfect party: 3 chips, 2 dips, 2 sweet packs. Feeds 6-8 people.",
    originalPrice: BigInt(44900),
    dealPrice: BigInt(31900),
    imageUrl: "/assets/generated/combo-box.dim_600x400.jpg",
  },
  {
    name: "Healthy Starter Pack",
    description:
      "Begin your healthy snacking journey with 6 guilt-free options: seeds, nuts, protein bars & more.",
    originalPrice: BigInt(49900),
    dealPrice: BigInt(34900),
    imageUrl: "/assets/generated/combo-box.dim_600x400.jpg",
  },
];

const WHY_ITEMS = [
  {
    icon: "🚀",
    title: "Fast Delivery",
    desc: "Same day & next day delivery available",
  },
  {
    icon: "✅",
    title: "Quality Assured",
    desc: "Every product is freshness-tested",
  },
  {
    icon: "💝",
    title: "Curated Picks",
    desc: "Expert-selected flavors you'll love",
  },
];

function ProductCard({
  product,
  onAddToCart,
}: { product: Product; onAddToCart: (id: bigint) => void }) {
  const [pulse, setPulse] = useState(false);
  const rating = getProductRating(product.id);

  const handleAdd = () => {
    setPulse(true);
    onAddToCart(product.id);
    setTimeout(() => setPulse(false), 350);
  };

  return (
    <motion.div
      className="product-card bg-white rounded-3xl overflow-hidden shadow-snack-card flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="relative overflow-hidden h-48">
        <img
          src={getCategoryImage(product.category)}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        <div
          className="absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full"
          style={{
            backgroundColor: "rgba(242,138,26,0.15)",
            color: "#D86A06",
            backdropFilter: "blur(4px)",
          }}
        >
          Fresh
        </div>
      </div>
      <div className="flex flex-col flex-1 p-4">
        <h3
          className="text-sm font-semibold leading-tight mb-1 line-clamp-2"
          style={{ color: "#4A2C1A" }}
        >
          {product.name}
        </h3>
        <div className="mb-2">
          <StarRating rating={rating} />
        </div>
        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-base font-bold" style={{ color: "#4A2C1A" }}>
            &#8377;{(Number(product.price) / 100).toFixed(2)}
          </span>
          <motion.button
            type="button"
            onClick={handleAdd}
            animate={pulse ? { scale: [1, 0.9, 1.05, 1] } : {}}
            transition={{ duration: 0.3 }}
            className="btn-orange text-xs px-4 py-2"
            data-ocid="products.button"
          >
            ADD TO CART
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | null>(
    null,
  );
  const productsRef = useRef<HTMLDivElement>(null);

  const { data: allProducts = [], isLoading: productsLoading } =
    useProductCatalog();
  const { data: combos = [] } = useComboDeals();
  const { data: reviews = [] } = useRecentReviews();
  const addToCart = useAddToCart();

  const filteredProducts = activeCategory
    ? allProducts.filter((p) => p.category === activeCategory)
    : allProducts;

  const displayReviews =
    reviews.length > 0
      ? reviews.slice(0, 3).map((r) => ({
          name: r.name,
          rating: Number(r.rating),
          comment: r.comment,
        }))
      : FALLBACK_REVIEWS;

  const handleAddToCart = async (productId: bigint) => {
    try {
      await addToCart.mutateAsync({ productId, qty: BigInt(1) });
      toast.success("Added to cart! 🛒");
    } catch {
      toast.error("Failed to add to cart");
    }
  };

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const comboList = combos.length > 0 ? combos : FALLBACK_COMBOS;

  return (
    <main className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: "#FFF7EE", minHeight: "580px" }}
      >
        <div className="blob-1" style={{ top: "-80px", left: "-80px" }} />
        <div className="blob-2" style={{ bottom: "0", right: "10%" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <motion.div
              className="flex-1 w-full lg:w-1/2 order-2 lg:order-1"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(242,138,26,0.15) 0%, transparent 70%)",
                    transform: "scale(1.1)",
                  }}
                />
                <img
                  src="/assets/generated/hero-snacks.dim_800x600.jpg"
                  alt="Delicious snacks"
                  className="relative w-full object-cover rounded-3xl shadow-snack-hover"
                  style={{ maxHeight: "420px" }}
                />
              </div>
            </motion.div>

            <motion.div
              className="flex-1 order-1 lg:order-2 text-center lg:text-left"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            >
              <span
                className="inline-block text-xs font-semibold tracking-widest uppercase mb-4 px-3 py-1 rounded-full"
                style={{
                  backgroundColor: "rgba(242,138,26,0.15)",
                  color: "#D86A06",
                }}
              >
                🍿 Cravings Delivered Fresh &amp; Fast
              </span>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5"
                style={{ color: "#4A2C1A" }}
              >
                Crave the Best? <br />
                Indulge in{" "}
                <span style={{ color: "#F28A1A" }}>Premium Snacks!</span>
              </h1>
              <p
                className="text-base sm:text-lg mb-8 max-w-md mx-auto lg:mx-0"
                style={{ color: "#6B5448" }}
              >
                Handpicked snacks delivered fresh to your doorstep.
                <br />
                Explore 100+ flavors from across India.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={scrollToProducts}
                  className="btn-orange px-8 py-4 text-sm tracking-wider font-semibold flex items-center gap-2 justify-center"
                  data-ocid="hero.primary_button"
                >
                  SHOP NOW <ChevronRight size={16} />
                </button>
                <a
                  href="#offers"
                  className="px-8 py-4 text-sm font-semibold rounded-full border-2 transition-all hover:bg-snack-beige flex items-center gap-2 justify-center"
                  style={{ borderColor: "#F28A1A", color: "#F28A1A" }}
                  data-ocid="hero.secondary_button"
                >
                  View Offers
                </a>
              </div>

              <div className="flex gap-8 mt-8 justify-center lg:justify-start">
                {STATS.map((s) => (
                  <div key={s.label} className="text-center">
                    <div
                      className="text-xl font-bold"
                      style={{ color: "#F28A1A" }}
                    >
                      {s.num}
                    </div>
                    <div className="text-xs" style={{ color: "#6B5448" }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Category Strip */}
      <section className="py-12" style={{ backgroundColor: "#F3E1C9" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-2xl font-bold text-center mb-8"
            style={{ color: "#4A2C1A" }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Shop by Category
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map((cat, idx) => (
              <motion.button
                type="button"
                key={cat.key}
                onClick={() => {
                  setActiveCategory((prev) =>
                    prev === cat.key ? null : cat.key,
                  );
                  scrollToProducts();
                }}
                className="category-card rounded-3xl overflow-hidden shadow-snack-card text-left"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                data-ocid="category.tab"
              >
                <div
                  className="rounded-3xl overflow-hidden"
                  style={
                    activeCategory === cat.key
                      ? { outline: "2px solid #F28A1A" }
                      : {}
                  }
                >
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="w-full h-36 object-cover"
                    loading="lazy"
                  />
                  <div className="bg-white px-4 py-3 flex items-center gap-2">
                    <span style={{ color: "#F28A1A" }}>{cat.icon}</span>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: "#4A2C1A" }}
                    >
                      {cat.label}
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section
        id="products"
        ref={productsRef}
        className="py-14"
        style={{ backgroundColor: "#FFF7EE" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2
                className="text-2xl sm:text-3xl font-bold"
                style={{ color: "#4A2C1A" }}
              >
                {activeCategory
                  ? CATEGORIES.find((c) => c.key === activeCategory)?.label
                  : "Featured Snacks"}
              </h2>
              <p className="text-sm mt-1" style={{ color: "#6B5448" }}>
                Hand-picked for you &middot; Always fresh
              </p>
            </motion.div>
            {activeCategory && (
              <button
                type="button"
                onClick={() => setActiveCategory(null)}
                className="text-sm font-medium px-4 py-2 rounded-full border"
                style={{ borderColor: "#F28A1A", color: "#F28A1A" }}
                data-ocid="products.secondary_button"
              >
                View All
              </button>
            )}
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={String(i)}
                  className="bg-white rounded-3xl overflow-hidden shadow-snack-card animate-pulse"
                  data-ocid="products.loading_state"
                >
                  <div className="h-48 bg-snack-beige/60" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-snack-beige/60 rounded-full w-3/4" />
                    <div className="h-3 bg-snack-beige/40 rounded-full w-1/2" />
                    <div className="h-8 bg-snack-beige/60 rounded-full mt-3" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-16" data-ocid="products.empty_state">
              <Package
                size={48}
                className="mx-auto mb-4"
                style={{ color: "#D4B896" }}
              />
              <p style={{ color: "#6B5448" }}>
                No snacks found in this category yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={String(product.id)}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Combo Deals */}
      <section
        id="offers"
        className="py-14"
        style={{ backgroundColor: "#F3E1C9" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span
              className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-3 inline-block"
              style={{
                backgroundColor: "rgba(242,138,26,0.18)",
                color: "#D86A06",
              }}
            >
              🔥 Hot Deals
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold"
              style={{ color: "#4A2C1A" }}
            >
              Combo Deals
            </h2>
            <p className="text-sm mt-2" style={{ color: "#6B5448" }}>
              Stack up and save more
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {comboList.map((combo, idx) => (
              <motion.div
                key={combo.name}
                className="product-card bg-white rounded-3xl overflow-hidden shadow-snack-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                data-ocid={`offers.item.${idx + 1}`}
              >
                <div className="relative">
                  <img
                    src="/assets/generated/combo-box.dim_600x400.jpg"
                    alt={combo.name}
                    className="w-full h-52 object-cover"
                    loading="lazy"
                  />
                  <div
                    className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, #F28A1A 0%, #D86A06 100%)",
                    }}
                  >
                    SAVE{" "}
                    {Math.round(
                      ((Number(combo.originalPrice) - Number(combo.dealPrice)) /
                        Number(combo.originalPrice)) *
                        100,
                    )}
                    %
                  </div>
                </div>
                <div className="p-5">
                  <h3
                    className="text-base font-bold mb-1"
                    style={{ color: "#4A2C1A" }}
                  >
                    {combo.name}
                  </h3>
                  <p
                    className="text-sm mb-3 line-clamp-2"
                    style={{ color: "#6B5448" }}
                  >
                    {combo.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span
                        className="text-sm line-through mr-2"
                        style={{ color: "#A08060" }}
                      >
                        &#8377;{(Number(combo.originalPrice) / 100).toFixed(2)}
                      </span>
                      <span
                        className="text-xl font-bold"
                        style={{ color: "#F28A1A" }}
                      >
                        &#8377;{(Number(combo.dealPrice) / 100).toFixed(2)}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn-orange text-xs px-5 py-2"
                      onClick={() => toast.success("Combo added to cart! 🎁")}
                      data-ocid="offers.button"
                    >
                      GRAB DEAL
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-14" style={{ backgroundColor: "#FFF7EE" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span
              className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-3 inline-block"
              style={{
                backgroundColor: "rgba(242,138,26,0.18)",
                color: "#D86A06",
              }}
            >
              ❤️ Happy Customers
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold"
              style={{ color: "#4A2C1A" }}
            >
              What People Say
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayReviews.map((review, idx) => (
              <motion.div
                key={review.name}
                className="bg-white rounded-3xl p-6 shadow-snack-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.12 }}
                data-ocid={`reviews.item.${idx + 1}`}
              >
                <StarRating rating={review.rating} size={16} />
                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: "#6B5448" }}
                >
                  &ldquo;{review.comment}&rdquo;
                </p>
                <div
                  className="flex items-center gap-3 mt-4 pt-4 border-t"
                  style={{ borderColor: "#F3E1C9" }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, #F28A1A 0%, #D86A06 100%)",
                    }}
                  >
                    {review.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "#4A2C1A" }}
                    >
                      {review.name}
                    </p>
                    <p className="text-xs" style={{ color: "#A08060" }}>
                      Verified Buyer
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-14"
        style={{
          background: "linear-gradient(135deg, #F3E1C9 0%, #EBC9A6 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-2xl sm:text-3xl font-bold mb-4"
              style={{ color: "#4A2C1A" }}
            >
              Why SnackZone?
            </h2>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "#6B5448" }}
            >
              We&rsquo;re passionate about bringing the best snacks from every
              corner of India right to your doorstep. From traditional namkeens
              to modern healthy bites &mdash; we curate only the freshest, most
              delicious options.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {WHY_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="bg-white/70 rounded-2xl p-5 shadow-snack-card"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <h3 className="font-bold mb-1" style={{ color: "#4A2C1A" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm" style={{ color: "#6B5448" }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
