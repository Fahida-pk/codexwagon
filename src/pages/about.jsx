import React from "react";
import { Helmet } from "react-helmet";

export default function About() {
  return (
    <>
      <Helmet>
        <title>About — CodexWagon</title>
        <meta name="description" content="About CodexWagon — Kerala-based IT company for web, mobile, cloud and AI solutions."/>
        <meta name="keywords" content="IT company Kerala, software company Kerala, web development in Kerala"/>
      </Helmet>

      <section className="py-16">
        <div className="container mx-auto px-6 max-w-5xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">About Us</h1>
          <p className="text-slate-700 leading-relaxed">
            We deliver scalable products with modern stacks — React/Next.js, Flutter,
            and cloud-native deployments on AWS/GCP/Azure. Our AI team builds chatbots,
            RAG search, and workflow automation tailored to Kerala businesses.
          </p>
        </div>
      </section>
    </>
  );
}
