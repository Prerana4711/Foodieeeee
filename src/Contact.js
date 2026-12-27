import { MdOutlineEmail } from "react-icons/md";
import { FiGlobe, FiGithub } from "react-icons/fi";
import usePageTitle from "./utils/usePageTitle";

const LINKS = [
  { icon: MdOutlineEmail, label: "Email", value: "pgballia97@gmail.com", href: "mailto:pgballia97@gmail.com?subject=Foodiee" },
  { icon: FiGlobe, label: "Portfolio", value: "portfoliodec2026.vercel.app", href: "https://portfoliodec2026.vercel.app/" },
  { icon: FiGithub, label: "GitHub", value: "github.com/Prerana4711", href: "https://github.com/Prerana4711" },
];

const Contact = () => {
  usePageTitle("Contact");
  return (
    <main className="max-w-xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800">Contact us</h1>
      <p className="text-gray-600 mt-2">Questions, feedback or a job opportunity? We'd love to hear from you.</p>
      <ul className="mt-6 space-y-3">
        {LINKS.map(({ icon: Icon, label, value, href }) => (
          <li key={label}>
            <a
              className="flex items-center gap-4 bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition-shadow"
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
            >
              <Icon className="text-3xl text-orange-500 shrink-0" aria-hidden="true" />
              <span>
                <span className="block text-sm text-gray-500">{label}</span>
                <span className="font-semibold text-gray-800 break-all">{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
};

export default Contact;
