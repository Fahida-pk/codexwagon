import React from "react";
import { Helmet } from "react-helmet";

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact — CodexWagon</title>
        <meta name="description" content="Contact CodexWagon for IT services in Kerala — web, mobile, cloud & AI." />
        <meta name="keywords" content="contact CodexWagon, IT company Kerala, software company Kerala" />
      </Helmet>

      <section className="py-16">
        <div className="container mx-auto px-6 max-w-xl">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">Contact Us</h1>
          <form className="grid gap-4">
            <input className="border rounded-lg px-4 py-3" placeholder="Your Name" />
            <input className="border rounded-lg px-4 py-3" type="email" placeholder="Your Email" />
            <textarea className="border rounded-lg px-4 py-3" rows="5" placeholder="Your Message" />
            <button className="btn btn-primary w-full">Send Message</button>
          </form>
        </div>
      </section>
    </>
  );
}
