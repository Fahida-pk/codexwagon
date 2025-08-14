import React from "react";

const items = [
  { icon: "💻", title: "Web Development", desc: "Next.js/React, E-commerce, CMS." },
  { icon: "📱", title: "Mobile Development", desc: "Android, iOS, Flutter apps." },
  { icon: "☁️", title: "Cloud Services", desc: "AWS / GCP / Azure deployments." },
  { icon: "🤖", title: "AI Services", desc: "Chatbots, RAG, automation." },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-16 md:py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s, i) => (
            <div key={i} className="card text-center animate-fadeUp" style={{animationDelay:`${i*100}ms`}}>
              <div className="text-5xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
