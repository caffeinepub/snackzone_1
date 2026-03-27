import { useNavigate } from "@tanstack/react-router";
import { CheckCircle, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { useCart, usePlaceOrder, useProductCatalog } from "../hooks/useQueries";
import { getCategoryImage } from "../utils/imageMap";

type PaymentMethod = "cod" | "upi" | "card";

const DELIVERY_FIELDS = [
  {
    name: "name" as const,
    label: "Full Name",
    type: "text",
    placeholder: "Rahul Sharma",
  },
  {
    name: "email" as const,
    label: "Email",
    type: "email",
    placeholder: "rahul@email.com",
  },
  {
    name: "phone" as const,
    label: "Phone",
    type: "tel",
    placeholder: "+91 98765 43210",
  },
  { name: "city" as const, label: "City", type: "text", placeholder: "Mumbai" },
];

const PAYMENT_OPTIONS = [
  {
    value: "cod" as const,
    label: "Cash on Delivery",
    desc: "Pay when your order arrives",
    icon: "💵",
  },
  {
    value: "upi" as const,
    label: "UPI Payment",
    desc: "Google Pay, PhonePe, Paytm & more",
    icon: "📱",
  },
  {
    value: "card" as const,
    label: "Credit / Debit Card",
    desc: "Visa, Mastercard, RuPay",
    icon: "💳",
  },
];

export function CheckoutPage() {
  const navigate = useNavigate();
  const { data: cartItems = [] } = useCart();
  const { data: products = [] } = useProductCatalog();
  const placeOrder = usePlaceOrder();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pin: "",
  });
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [success, setSuccess] = useState(false);

  const enrichedItems = cartItems.map((ci) => {
    const product = products.find((p) => p.id === ci.productId);
    return { ...ci, product };
  });

  const subtotal = enrichedItems.reduce((sum, item) => {
    if (!item.product) return sum;
    return sum + (Number(item.product.price) / 100) * Number(item.quantity);
  }, 0);

  const shipping = subtotal > 499 ? 0 : 49;
  const total = subtotal + shipping;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await placeOrder.mutateAsync();
      setSuccess(true);
      toast.success("Order placed successfully! 🎉");
    } catch {
      toast.error("Failed to place order. Please try again.");
    }
  };

  if (success) {
    return (
      <div style={{ backgroundColor: "#F3E1C9", minHeight: "100vh" }}>
        <Header />
        <main className="pt-20 flex items-center justify-center min-h-screen">
          <motion.div
            className="bg-white rounded-3xl p-12 shadow-snack text-center max-w-md mx-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            data-ocid="checkout.success_state"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="mb-6"
            >
              <CheckCircle
                size={64}
                className="mx-auto"
                style={{ color: "#F28A1A" }}
              />
            </motion.div>
            <h2
              className="text-2xl font-bold mb-3"
              style={{ color: "#4A2C1A" }}
            >
              Order Placed! 🎉
            </h2>
            <p className="text-base mb-6" style={{ color: "#6B5448" }}>
              Your snacks are being packed and will be delivered soon.
            </p>
            <p className="text-sm mb-8" style={{ color: "#A08060" }}>
              Order confirmation will be sent to your email.
            </p>
            <button
              type="button"
              onClick={() => navigate({ to: "/" })}
              className="btn-orange px-8 py-3 text-sm font-semibold"
              data-ocid="checkout.primary_button"
            >
              CONTINUE SHOPPING
            </button>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#F3E1C9", minHeight: "100vh" }}>
      <Header />
      <main className="pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <motion.h1
            className="text-3xl font-bold mb-8"
            style={{ color: "#4A2C1A" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Checkout
          </motion.h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                className="bg-white rounded-3xl p-7 shadow-snack"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2
                  className="text-lg font-bold mb-5"
                  style={{ color: "#4A2C1A" }}
                >
                  Delivery Details
                </h2>
                <form id="checkout-form" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {DELIVERY_FIELDS.map((field) => (
                      <div key={field.name}>
                        <label
                          htmlFor={`checkout-${field.name}`}
                          className="block text-sm font-medium mb-1.5"
                          style={{ color: "#4A2C1A" }}
                        >
                          {field.label}
                        </label>
                        <input
                          id={`checkout-${field.name}`}
                          type={field.type}
                          required
                          value={form[field.name]}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              [field.name]: e.target.value,
                            }))
                          }
                          placeholder={field.placeholder}
                          className="w-full px-4 py-3 rounded-xl border bg-[#FFF7EE] text-sm focus:outline-none focus:ring-2"
                          style={{ borderColor: "#D4B896", color: "#4A2C1A" }}
                          data-ocid="checkout.input"
                        />
                      </div>
                    ))}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="checkout-address"
                        className="block text-sm font-medium mb-1.5"
                        style={{ color: "#4A2C1A" }}
                      >
                        Address
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        required
                        value={form.address}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, address: e.target.value }))
                        }
                        placeholder="House/Flat No., Street, Area"
                        className="w-full px-4 py-3 rounded-xl border bg-[#FFF7EE] text-sm focus:outline-none focus:ring-2"
                        style={{ borderColor: "#D4B896", color: "#4A2C1A" }}
                        data-ocid="checkout.input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-pin"
                        className="block text-sm font-medium mb-1.5"
                        style={{ color: "#4A2C1A" }}
                      >
                        PIN Code
                      </label>
                      <input
                        id="checkout-pin"
                        type="text"
                        required
                        pattern="[0-9]{6}"
                        value={form.pin}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, pin: e.target.value }))
                        }
                        placeholder="400001"
                        maxLength={6}
                        className="w-full px-4 py-3 rounded-xl border bg-[#FFF7EE] text-sm focus:outline-none focus:ring-2"
                        style={{ borderColor: "#D4B896", color: "#4A2C1A" }}
                        data-ocid="checkout.input"
                      />
                    </div>
                  </div>
                </form>
              </motion.div>

              <motion.div
                className="bg-white rounded-3xl p-7 shadow-snack"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2
                  className="text-lg font-bold mb-5"
                  style={{ color: "#4A2C1A" }}
                >
                  Payment Method
                </h2>
                <div className="space-y-3">
                  {PAYMENT_OPTIONS.map((option) => (
                    <label
                      key={option.value}
                      htmlFor={`payment-${option.value}`}
                      className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                        payment === option.value
                          ? "border-2"
                          : "hover:bg-snack-beige/30"
                      }`}
                      style={
                        payment === option.value
                          ? {
                              borderColor: "#F28A1A",
                              backgroundColor: "rgba(242,138,26,0.06)",
                            }
                          : { borderColor: "#D4B896" }
                      }
                    >
                      <input
                        id={`payment-${option.value}`}
                        type="radio"
                        name="payment"
                        value={option.value}
                        checked={payment === option.value}
                        onChange={() => setPayment(option.value)}
                        className="sr-only"
                        data-ocid="checkout.radio"
                      />
                      <span className="text-2xl">{option.icon}</span>
                      <div className="flex-1">
                        <p
                          className="text-sm font-semibold"
                          style={{ color: "#4A2C1A" }}
                        >
                          {option.label}
                        </p>
                        <p className="text-xs" style={{ color: "#6B5448" }}>
                          {option.desc}
                        </p>
                      </div>
                      <div
                        className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                        style={
                          payment === option.value
                            ? { borderColor: "#F28A1A" }
                            : { borderColor: "#D4B896" }
                        }
                      >
                        {payment === option.value && (
                          <div
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: "#F28A1A" }}
                          />
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
            >
              <div className="bg-white rounded-3xl p-6 shadow-snack sticky top-24">
                <h2
                  className="text-lg font-bold mb-5"
                  style={{ color: "#4A2C1A" }}
                >
                  Order Summary
                </h2>

                {enrichedItems.length === 0 ? (
                  <p
                    className="text-sm text-center py-6"
                    style={{ color: "#6B5448" }}
                    data-ocid="checkout.empty_state"
                  >
                    No items in cart
                  </p>
                ) : (
                  <div className="space-y-3 mb-5">
                    {enrichedItems.map((item, idx) => (
                      <div
                        key={String(item.productId)}
                        className="flex items-center gap-3"
                        data-ocid={`checkout.item.${idx + 1}`}
                      >
                        <img
                          src={
                            item.product
                              ? getCategoryImage(item.product.category)
                              : "/assets/generated/cat-chips.dim_400x300.jpg"
                          }
                          alt={item.product?.name || "Snack"}
                          className="w-12 h-12 object-cover rounded-xl"
                        />
                        <div className="flex-1 min-w-0">
                          <p
                            className="text-xs font-semibold truncate"
                            style={{ color: "#4A2C1A" }}
                          >
                            {item.product?.name || "Snack"}
                          </p>
                          <p className="text-xs" style={{ color: "#6B5448" }}>
                            Qty: {String(item.quantity)}
                          </p>
                        </div>
                        <span
                          className="text-xs font-bold"
                          style={{ color: "#F28A1A" }}
                        >
                          &#8377;
                          {item.product
                            ? (
                                (Number(item.product.price) / 100) *
                                Number(item.quantity)
                              ).toFixed(2)
                            : "0.00"}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div
                  className="border-t pt-4 space-y-2"
                  style={{ borderColor: "#F3E1C9" }}
                >
                  <div className="flex justify-between text-sm">
                    <span style={{ color: "#6B5448" }}>Subtotal</span>
                    <span style={{ color: "#4A2C1A" }}>
                      &#8377;{subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: "#6B5448" }}>Shipping</span>
                    <span
                      style={{ color: shipping === 0 ? "#22C55E" : "#4A2C1A" }}
                    >
                      {shipping === 0 ? "FREE" : `\u20b9${shipping}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs" style={{ color: "#A08060" }}>
                      Free shipping on orders above &#8377;499
                    </p>
                  )}
                  <div
                    className="flex justify-between text-base font-bold pt-2 border-t"
                    style={{ borderColor: "#F3E1C9", color: "#4A2C1A" }}
                  >
                    <span>Total</span>
                    <span style={{ color: "#F28A1A" }}>
                      &#8377;{total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  form="checkout-form"
                  disabled={placeOrder.isPending || enrichedItems.length === 0}
                  className="btn-orange w-full py-4 mt-5 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                  data-ocid="checkout.submit_button"
                >
                  {placeOrder.isPending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Placing
                      Order...
                    </>
                  ) : (
                    "PLACE ORDER"
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
