import { Link } from "react-router-dom";
import usePageTitle from "./utils/usePageTitle";

const Card = ({ title, children }) => (
  <section className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-orange-400 hover:shadow-lg transition-shadow">
    <h2 className="font-bold text-xl text-orange-600 mb-2">{title}</h2>
    <div className="text-gray-700 leading-relaxed">{children}</div>
  </section>
);

const About = () => {
  usePageTitle("About");
  return (
    <main className="max-w-3xl mx-auto px-4 py-8 space-y-5">
      <h1 className="text-3xl font-bold text-gray-800">About Foodiee</h1>
      <Card title="About us">
        Welcome to Foodiee, where we bring delicious food right to your fingertips! We're passionate about connecting
        food lovers with their favourite meals. Whether you're craving a quick snack, a hearty meal or a new cuisine,
        we've got you covered.
      </Card>
      <Card title="Our mission">
        We aim to make food ordering simple, fast and enjoyable, with a wide network of restaurants, cafes and home
        kitchens so that every meal is delightful and hassle-free.
      </Card>
      <Card title="Why choose us?">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Variety:</strong> a wide range of cuisines and dishes for every craving.</li>
          <li><strong>Convenience:</strong> order your favourite meals anytime, anywhere.</li>
          <li><strong>Quality:</strong> trusted restaurants and fresh food.</li>
          <li><strong>Speed:</strong> fast, reliable delivery, so food arrives just the way you like it.</li>
        </ul>
      </Card>
      <Card title="Join us on a culinary journey">
        Foodiee is more than a food app. It's your partner in discovering new flavours, supporting local eateries and
        making every meal memorable.
      </Card>
      <Card title="Contact us">
        Questions or feedback? <Link className="text-orange-600 font-semibold hover:underline" to="/contact">Get in touch</Link>.
      </Card>
    </main>
  );
};

export default About;
