import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ✅ Helper function taaki baar-baar id nikalne ka code na likhna pade
const getUserId = (req) => {
  const user = req.user || {};
  return user._id || user.id || user.userId;
};

// ✅ ADD TO CART
const addToCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = getUserId(req);

    if (!userId) {
      return res.status(400).json({ message: "Token se User ID nahi mili!", tokenData: req.user });
    }

    let cartItem = await Cart.findOne({ userId, productId });

    if (cartItem) {
      cartItem.quantity += 1;
      await cartItem.save();
    } else {
      await Cart.create({ userId, productId, quantity: 1 });
    }

    res.json({ message: "Added to cart successfully" });
  } catch (error) {
    console.error("Cart Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ GET CART COUNT
const getCartCount = async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(400).json({ message: "Unauthorized" });

    const items = await Cart.find({ userId });
    const count = items.reduce((sum, item) => sum + item.quantity, 0);

    res.json(count);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ GET CART ITEMS
const getCartItems = async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(400).json({ message: "Unauthorized" });

    const items = await Cart.find({ userId }).populate("productId");

    const formatted = items.map(item => ({
      productId: item.productId._id,
      name: item.productId.name,
      price: item.productId.price,
      quantity: item.quantity,
      total: item.quantity * item.productId.price
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ CREATE STRIPE PAYMENT
const createPaymentIntent = async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(400).json({ message: "Unauthorized" });

    const items = await Cart.find({ userId }).populate("productId");
    if (!items.length) return res.status(400).json({ message: "Cart is empty" });

    const total = items.reduce((sum, item) => sum + item.quantity * item.productId.price, 0);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: total * 100,
      currency: "inr",
      automatic_payment_methods: { enabled: true }
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error("Stripe Error:", error);
    res.status(500).json({ message: "Payment creation failed", error: error.message });
  }
};

// ✅ CONFIRM ORDER
const confirmOrder = async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(400).json({ message: "Unauthorized" });

    const { name, email, phone, address, city, state, postalCode } = req.body;
    const items = await Cart.find({ userId }).populate("productId");

    if (!items.length) return res.status(400).json({ message: "Cart is empty" });

    const orderItems = items.map(item => ({
      productId: item.productId._id,
      quantity: item.quantity,
      price: item.productId.price
    }));

    const total = orderItems.reduce((sum, item) => sum + item.quantity * item.price, 0);

    await Order.create({
      userId, items: orderItems, name, email, phone, address, city, state, postalCode, totalAmount: total
    });

    await Cart.deleteMany({ userId });

    res.json({ message: "Order placed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Order failed", error: error.message });
  }
};

export default { addToCart, getCartCount, getCartItems, createPaymentIntent, confirmOrder };