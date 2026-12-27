const Footer = () => (
  <footer className="bg-yellow-500 text-white py-6 mt-auto">
    <div className="max-w-6xl mx-auto px-4 text-center text-sm space-y-1">
      <p>
        &copy; {new Date().getFullYear()} <span className="font-semibold">Foodiee</span>, built by{" "}
        <a className="underline font-semibold" href="https://portfoliodec2026.vercel.app/" target="_blank" rel="noreferrer">
          Prerana Gupta
        </a>
        . Made with ❤️ for food lovers.
      </p>
      <p className="text-white/90">
        A portfolio demo, not affiliated with Swiggy. Restaurant data and photos come from Swiggy's public listings; orders are not real.
      </p>
    </div>
  </footer>
);

export default Footer;
