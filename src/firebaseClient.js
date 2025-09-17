// src/cloud/firebaseClient.js

// (Optional) Firebase init – only needed if you want Auth, Firestore, etc.
export function firebaseClient() {
  if (typeof window === "undefined") return;
  if (window.__firebase_initialized) return;

  try {
    // Normally you’d import firebase/app and initialize here
    // For now, just mark as initialized
    window.__firebase_initialized = true;
  } catch (e) {
    console.warn("Firebase client not initialized", e);
  }
}

// Function to send the order to your backend (API route)
export async function placeOrder(orderPayload) {
  const resp = await fetch("/api/placeOrder", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderPayload),
  });

  if (!resp.ok) throw new Error("Network error");
  return resp.json(); // { success: true, orderId: "123abc" }
}
