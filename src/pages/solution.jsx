import React from "react";

export default function Solutions() {
  const solutions = [
    {
      icon: "💡",
      title: "Business Strategy",
      description: "Tailored strategies to grow and scale your business."
    },
    {
      icon: "⚡",
      title: "Automation Systems",
      description: "Streamlined workflows to save time and costs."
    },
    {
      icon: "🔒",
      title: "Cybersecurity",
      description: "Secure and protect your digital assets."
    },
    {
      icon: "📊",
      title: "Data Analytics",
      description: "Insights and intelligence from your data."
    }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Our Solutions</h2>
        <div className="grid gap-8 md:grid-cols-4">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="p-6 bg-blue-50 rounded-lg shadow hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <div className="text-4xl mb-4">{solution.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{solution.title}</h3>
              <p className="text-gray-600">{solution.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
