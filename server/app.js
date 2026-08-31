import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import crypto from "crypto";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

let addresses = [];
let orders = [];
const makeId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

app.get("/api/addresses", (req, res) => res.json(addresses));
app.post("/api/addresses", (req, res) => {
  const address = { _id: makeId(), ...req.body };
  addresses.push(address);
  res.status(201).json(address);
});
app.put("/api/addresses/:id", (req, res) => {
  const index = addresses.findIndex((address) => address._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Address not found." });
  addresses[index] = { ...addresses[index], ...req.body, _id: req.params.id };
  return res.json(addresses[index]);
});
app.delete("/api/addresses/:id", (req, res) => {
  const before = addresses.length;
  addresses = addresses.filter((address) => address._id !== req.params.id);
  if (addresses.length === before) return res.status(404).json({ message: "Address not found." });
  return res.status(204).end();
});
app.get("/api/orders", (req, res) => {
  const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.max(Number.parseInt(req.query.limit, 10) || 5, 1);
  const start = (page - 1) * limit;
  res.json({ orders: orders.slice(start, start + limit), totalPages: Math.max(1, Math.ceil(orders.length / limit)) });
});
app.post("/api/orders", (req, res) => {
  const order = { _id: makeId(), createdAt: new Date().toISOString(), ...req.body };
  orders.unshift(order);
  res.status(201).json(order);
});
app.post("/api/payments/create-payment-intent", (req, res) => {
  res.status(501).json({ message: "Online payments require Stripe credentials. Configure them before accepting real payments." });
});
app.post("/api/payments/razorpay-order", async (req, res) => {
  const amount = Math.round(Number(req.body.amount) * 100);
  if (!Number.isSafeInteger(amount) || amount <= 0) return res.status(400).json({ message: "A valid payment amount is required." });
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) return res.status(503).json({ message: "Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to the deployment environment." });
  try {
    const credentials = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString("base64");
    const gatewayResponse = await fetch("https://api.razorpay.com/v1/orders", { method: "POST", headers: { Authorization: `Basic ${credentials}`, "Content-Type": "application/json" }, body: JSON.stringify({ amount, currency: "INR", receipt: `bujji_${Date.now()}` }) });
    const gatewayOrder = await gatewayResponse.json();
    if (!gatewayResponse.ok) return res.status(gatewayResponse.status).json({ message: gatewayOrder.error?.description || "Could not create the payment order." });
    return res.status(201).json(gatewayOrder);
  } catch {
    return res.status(502).json({ message: "Could not reach Razorpay. Please try again." });
  }
});
app.post("/api/payments/verify-razorpay-payment", (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !process.env.RAZORPAY_KEY_SECRET) return res.status(400).json({ message: "Incomplete payment verification details." });
  const expectedSignature = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest("hex");
  if (expectedSignature.length !== razorpay_signature.length || !crypto.timingSafeEqual(Buffer.from(expectedSignature), Buffer.from(razorpay_signature))) return res.status(400).json({ message: "Payment verification failed." });
  return res.json({ verified: true });
});
app.get("/", (req, res) => res.send("BUJJI Backend Running"));

export default app;
