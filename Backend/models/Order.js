import mongoose from "mongoose"; // ✅ require ki jagah import use kiya

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "product" },
      quantity: Number,
      price: Number
    }
  ],
  name: String,
  email: String,
  phone: String,
  address: String,
  city: String,
  state: String,
  postalCode: String,
  totalAmount: Number,
  paymentIntentId: String,
  status: { type: String, default: "Paid" }
}, { timestamps: true });

export default mongoose.model("Order", orderSchema); // ✅ module.exports ki jagah export default use kiya