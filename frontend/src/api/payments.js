// src/api/payments.js
export async function createPaymentIntent({ amountCents, currency = "usd", metadata = {} }) {
  const res = await fetch("/api/payments/create-payment-intent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount: amountCents, currency, metadata }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || "Failed to create payment intent");
  }
  return await res.json();
}
