import React from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>CodexWagon – Web, Mobile, Cloud & AI in Kerala</title>
        <meta
          name="description"
          content="CodexWagon offers expert web, mobile, cloud, and AI solutions in Kerala. We build clean, modern, and impactful digital experiences."
        />
        <meta
          name="keywords"
          content="web development in Kerala, mobile development in Kerala, cloud service in Kerala, AI service in Kerala"
        />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1470&q=80')",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/20"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Transform Your Ideas into Reality
          </motion.h1>
          <motion.p
            className="max-w-xl text-lg md:text-xl mb-10"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            CodexWagon delivers professional web development, mobile apps, cloud
            solutions, and AI services to elevate your business in Kerala.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <a
              href="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition"
            >
              Get Started
            </a>
            <a
              href="/services"
              className="bg-white hover:bg-gray-100 text-gray-800 font-semibold px-8 py-3 rounded-lg shadow-lg transition"
            >
              Our Services
            </a>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-12"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Services
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80",
                title: "Web Development",
                desc: "SEO-friendly websites & web apps",
              },
              {
  img: "https://images.pexels.com/photos/5077042/pexels-photo-5077042.jpeg?auto=compress&cs=tinysrgb&w=600",
  title: "Mobile Apps",
  desc: "iOS & Android with modern UI/UX",
},


              {
                img: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=600&q=80",
                title: "Cloud Solutions",
                desc: "Secure, scalable infrastructure",
              },
              {
                img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
                title: "AI Services",
                desc: "Smart automation & chatbots",
              },
            ].map((s, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
              >
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                  <p className="text-gray-600">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.img
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=900&q=80"
            alt="Team working"
            className="rounded-2xl shadow-2xl"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About CodexWagon
            </h2>
            <p className="text-gray-700 mb-6">
              We are a passionate team of developers, designers, and strategists
              delivering innovative digital solutions. From responsive websites
              to AI-powered apps, we craft experiences that help businesses
              succeed online.
            </p>
            <div className="flex gap-4">
              <a
                href="/contact"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition"
              >
                Get Started
              </a>
              <a
                href="/services"
                className="bg-white hover:bg-gray-100 text-gray-800 font-semibold px-8 py-3 rounded-lg shadow-lg transition"
              >
                Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
