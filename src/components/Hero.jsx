import React from "react";

export default function Hero() {
  return (
   <section
  className="relative overflow-hidden bg-cover bg-center"
  style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
>
  <div className="bg-black/50">
    <div className="container mx-auto px-6 min-h-[72vh] grid place-items-center text-center">
      <div className="relative text-white">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 animate-slideIn">
          Trusted App & Web Development Partner
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 animate-fadeUp">
          We provide Web, Mobile, Cloud, and AI services in Kerala to grow your business.
        </p>
        <div className="flex items-center justify-center gap-3 animate-fadeUp">
          <a href="/contact" className="btn btn-primary">Get Started</a>
          <a href="/services" className="btn btn-light">Our Services</a>
        </div>
      </div>
    </div>
  </div>
</section>

  );
}
