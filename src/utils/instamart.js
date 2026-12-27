import { useState } from "react";
import usePageTitle from "./usePageTitle";

// Accordion: only one section is open at a time.
const SECTIONS = [
  { id: "about", title: "About Foodiee Mart", text: "Your one-stop shop for fresh groceries, delivered in minutes." },
  { id: "team", title: "Our team", text: "Passion, innovation and commitment: that's what defines us." },
  { id: "careers", title: "Careers", text: "Together, we innovate, collaborate and create the future. Coming soon!" },
];

const Section = ({ title, text, open, onToggle }) => (
  <div className="bg-white border border-yellow-200 rounded-xl shadow-sm">
    <h2>
      <button className="w-full flex justify-between items-center px-5 py-4 font-bold text-lg text-orange-600" aria-expanded={open} onClick={onToggle}>
        {title}
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
    </h2>
    {open && <p className="px-5 pb-5 text-gray-700">{text}</p>}
  </div>
);

const Mart = () => {
  usePageTitle("Mart");
  const [open, setOpen] = useState("about");
  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-1">Foodiee Mart</h1>
      <p className="text-gray-500 mb-6">Groceries are coming soon. Meanwhile, here's a little about us.</p>
      <div className="space-y-3">
        {SECTIONS.map((s) => (
          <Section key={s.id} title={s.title} text={s.text} open={open === s.id} onToggle={() => setOpen(open === s.id ? "" : s.id)} />
        ))}
      </div>
    </main>
  );
};

export default Mart;
