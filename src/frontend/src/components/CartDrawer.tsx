import { useNavigate } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import React from "react";
import { toast } from "sonner";
import { useCartContext } from "../context/CartContext";
import {
  useCart,
  useClearCart,
  useProductCatalog,
  useRemoveFromCart,
  useUpdateCartItem,
} from "../hooks/useQueries";
import { getCategoryImage } from "../utils/imageMap";

export function CartDrawer() {
  const { isCartOpen, closeCart } = useCartContext();
  const navigate = useNavigate();
  const { data: cartItems = [] } = useCart();
  const { data: products = [] } = useProductCatalog();
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveFromCart();
  const clearCart = useClearCart();

  const enrichedItems = cartItems.map((ci) => {
    const product = products.find((p) => p.id === ci.productId);
    return { ...ci, product };
  });

  const subtotal = enrichedItems.reduce((sum, item) => {
    if (!item.product) return sum;
    return sum + (Number(item.product.price) / 100) * Number(item.quantity);
  }, 0);

  const handleCheckout = () => {
    closeCart();
    navigate({ to: "/checkout" });
  };

  const handleClear = async () => {
    await clearCart.mutateAsync();
    toast.success("Cart cleared");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            onClick={closeCart}
            data-ocid="cart.modal"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-sm flex flex-col shadow-2xl"
            style={{ backgroundColor: "#FFF7EE" }}
            data-ocid="cart.sheet"
          >
            <div
              className="flex items-center justify-between px-6 py-5 border-b"
              style={{ borderColor: "#EBC9A6" }}
            >
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} style={{ color: "#F28A1A" }} />
                <span
                  className="text-lg font-bold"
                  style={{ color: "#4A2C1A" }}
                >
                  Your Cart
                </span>
                {cartItems.length > 0 && (
                  <span
                    className="text-sm px-2 py-0.5 rounded-full font-semibold"
                    style={{ backgroundColor: "#F28A1A", color: "white" }}
                  >
                    {cartItems.length}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="p-2 rounded-full hover:bg-snack-sand/40 transition-colors"
                aria-label="Close cart"
                data-ocid="cart.close_button"
              >
                <X size={20} style={{ color: "#4A2C1A" }} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {enrichedItems.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center h-48 gap-4"
                  data-ocid="cart.empty_state"
                >
                  <ShoppingBag size={48} style={{ color: "#D4B896" }} />
                  <p className="text-center" style={{ color: "#6B5448" }}>
                    Your cart is empty
                  </p>
                  <p
                    className="text-sm text-center"
                    style={{ color: "#A08060" }}
                  >
                    Add some delicious snacks!
                  </p>
                </div>
              ) : (
                enrichedItems.map((item, idx) => (
                  <div
                    key={String(item.productId)}
                    className="flex gap-3 bg-white rounded-2xl p-3 shadow-snack-card"
                    data-ocid={`cart.item.${idx + 1}`}
                  >
                    <img
                      src={
                        item.product
                          ? getCategoryImage(item.product.category)
                          : "/assets/generated/cat-chips.dim_400x300.jpg"
                      }
                      alt={item.product?.name || "Snack"}
                      className="w-16 h-16 object-cover rounded-xl flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-sm font-semibold truncate"
                        style={{ color: "#4A2C1A" }}
                      >
                        {item.product?.name || "Snack"}
                      </p>
                      <p
                        className="text-sm font-bold mt-0.5"
                        style={{ color: "#F28A1A" }}
                      >
                        &#8377;
                        {item.product
                          ? (Number(item.product.price) / 100).toFixed(2)
                          : "0.00"}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          className="w-7 h-7 rounded-full flex items-center justify-center border hover:bg-snack-beige transition-colors"
                          style={{ borderColor: "#D4B896" }}
                          onClick={() => {
                            const newQty = Number(item.quantity) - 1;
                            if (newQty <= 0) {
                              removeItem.mutate(item.productId);
                            } else {
                              updateItem.mutate({
                                productId: item.productId,
                                qty: BigInt(newQty),
                              });
                            }
                          }}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} style={{ color: "#4A2C1A" }} />
                        </button>
                        <span
                          className="text-sm font-semibold w-6 text-center"
                          style={{ color: "#4A2C1A" }}
                        >
                          {String(item.quantity)}
                        </span>
                        <button
                          type="button"
                          className="w-7 h-7 rounded-full flex items-center justify-center border hover:bg-snack-beige transition-colors"
                          style={{ borderColor: "#D4B896" }}
                          onClick={() =>
                            updateItem.mutate({
                              productId: item.productId,
                              qty: BigInt(Number(item.quantity) + 1),
                            })
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} style={{ color: "#4A2C1A" }} />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem.mutate(item.productId)}
                      className="p-1.5 self-start rounded-full hover:bg-red-50 transition-colors"
                      aria-label="Remove item"
                      data-ocid={`cart.delete_button.${idx + 1}`}
                    >
                      <Trash2 size={15} className="text-red-400" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {enrichedItems.length > 0 && (
              <div
                className="px-6 py-5 border-t space-y-3"
                style={{ borderColor: "#EBC9A6" }}
              >
                <div className="flex justify-between items-center">
                  <span
                    className="text-base font-semibold"
                    style={{ color: "#4A2C1A" }}
                  >
                    Subtotal
                  </span>
                  <span
                    className="text-xl font-bold"
                    style={{ color: "#F28A1A" }}
                  >
                    &#8377;{subtotal.toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="btn-orange w-full py-3 text-sm tracking-wide font-semibold"
                  data-ocid="cart.confirm_button"
                >
                  CHECKOUT &rarr;
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="w-full py-2.5 text-sm font-medium rounded-full border transition-colors hover:bg-red-50 hover:border-red-300"
                  style={{ borderColor: "#D4B896", color: "#6B5448" }}
                  data-ocid="cart.delete_button"
                >
                  CLEAR CART
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
