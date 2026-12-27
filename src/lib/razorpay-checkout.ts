export async function openRazorpay(order: {
  keyId: string;
  razorpayOrderId: string;
  amountPaise: number;
  phone?: string;
  description: string;
}) {
  await new Promise<void>((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Could not load Razorpay."));
    document.body.appendChild(script);
  });
  await new Promise<void>((resolve, reject) => {
    const checkout = new window.Razorpay({
      key: order.keyId,
      amount: order.amountPaise,
      currency: "INR",
      name: "JU ONE",
      description: order.description,
      order_id: order.razorpayOrderId,
      webview_intent: true,
      prefill: { contact: order.phone },
      handler() { resolve(); },
      modal: { ondismiss() { reject(new Error("Payment was closed.")); } },
    });
    checkout.open();
  });
}

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}
