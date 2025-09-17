// api/placeOrder.js

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const order = req.body;

    // ✅ Basic validation
    if (!order || !order.items) {
      return res.status(400).json({ success: false, error: "Invalid order" });
    }

    // Here you could save to Firebase Firestore, MongoDB, etc.
    // For now, just mock an orderId
    const orderId = "ORD-" + Math.random().toString(36).substr(2, 9);

    return res.status(200).json({ success: true, orderId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, error: err.message });
  }
}
