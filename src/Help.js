import { useState } from "react";
import { Link } from "react-router-dom";
import usePageTitle from "./utils/usePageTitle";

// Config-driven FAQ: add a question here and it appears on the page.
const FAQ = [
  {
    q: "How do I place an order?",
    a: "Open a restaurant, tap ADD on the dishes you want, then open the cart and tap Place order. This is a portfolio demo, so no real order is placed and nothing is charged.",
  },
  {
    q: "Why can my cart hold only one restaurant?",
    a: "Like real delivery apps, one order comes from one kitchen. If you add a dish from another restaurant, Foodiee asks before starting a new cart.",
  },
  {
    q: "Where does the restaurant data come from?",
    a: "Restaurants come live from Swiggy's public listings for Surat. When Swiggy doesn't respond, Foodiee shows a saved list instead, and when it doesn't share a menu, you'll see a clearly marked sample menu.",
  },
  {
    q: "Is my cart saved?",
    a: "Yes. Your cart is kept in this browser, so it's still there after a refresh.",
  },
  {
    q: "How are delivery fee and taxes worked out?",
    a: "Delivery is ₹39, or free on orders of ₹499 and above. Taxes are 5% of the item total.",
  },
];

const Help = () => {
  usePageTitle("Help");
  const [open, setOpen] = useState(0);
  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800">Help &amp; support</h1>
      <p className="text-gray-500 mt-1 mb-6">Frequently asked questions</p>
      <div className="space-y-3">
        {FAQ.map(({ q, a }, i) => (
          <div key={q} className="bg-white rounded-xl shadow-sm border border-yellow-200">
            <h2>
              <button
                className="w-full flex justify-between items-center gap-4 px-5 py-4 text-left font-semibold text-gray-800"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                {q}
                <span className="text-orange-500" aria-hidden="true">{open === i ? "−" : "+"}</span>
              </button>
            </h2>
            {open === i && <p className="px-5 pb-5 text-gray-600">{a}</p>}
          </div>
        ))}
      </div>
      <p className="mt-8 text-gray-600">
        Still need help? <Link className="text-orange-600 font-semibold hover:underline" to="/contact">Contact us</Link>.
      </p>
    </main>
  );
};

export default Help;
