const form = document.querySelector("#subscription");
const status = document.querySelector("#checkout-status");
const button = form.querySelector("button");
const token = import.meta.env.VITE_PADDLE_CLIENT_TOKEN || "live_aa7dbb01b9791cc3c02e6c9ca84";

if (token?.startsWith("live_")) {
  const script = document.createElement("script");
  script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
  script.onerror = () => {
    status.textContent = "Checkout could not load. Refresh this page to try again.";
  };
  script.onload = () => {
    try {
      window.Paddle.Initialize({
        token,
        eventCallback(event) {
          if (event.name === "checkout.error") {
            status.textContent = "Checkout could not open. Please try again or contact ductledger@gmail.com.";
          }
        },
      });
      button.disabled = false;
      status.textContent = "";
    } catch {
      script.onerror();
    }
  };
  document.head.append(script);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (button.disabled) return;
  status.textContent = "";
  try {
    window.Paddle.Checkout.open({
      items: [{ priceId: form.elements.price.value, quantity: 1 }],
    });
  } catch {
    status.textContent = "Checkout could not open. Please refresh and try again.";
  }
});
