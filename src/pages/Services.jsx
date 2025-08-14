import { motion } from "framer-motion";
import { FaLaptopCode, FaMobileAlt, FaCloud, FaRobot } from "react-icons/fa";

export default function Services() {
  const services = [
    { title: "Web Development", icon: <FaLaptopCode />, desc: "Responsive, SEO-optimized websites and web apps." },
    { title: "Mobile Apps", icon: <FaMobileAlt />, desc: "iOS and Android applications with modern UI/UX." },
    { title: "Cloud Solutions", icon: <FaCloud />, desc: "Secure and scalable cloud infrastructure." },
    { title: "AI & Automation", icon: <FaRobot />, desc: "Smart AI tools to automate your business." },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Our Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              className="p-6 bg-brand-50 rounded-lg shadow hover:shadow-lg transition"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl text-brand-600 mb-4">{s.icon}</div>
              <h3 className="font-semibold text-xl mb-2">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
