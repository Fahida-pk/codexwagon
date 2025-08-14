import React from "react";
import { Helmet } from "react-helmet";

export default function Portfolio() {
  return (
    <>
      <Helmet>
        <title>Projects — CodexWagon</title>
        <meta name="description" content="Selected web, mobile, cloud and AI projects delivered by CodexWagon." />
      </Helmet>

      <section className="py-16">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">Projects</h1>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card overflow-hidden animate-fadeUp" style={{animationDelay:`${i*60}ms`}}>
                <div className="h-40 bg-gradient-to-tr from-brand-200 to-brand-400" />
                <div className="pt-4">
                  <h3 className="text-lg font-semibold">Project {i + 1}</h3>
                  <p className="text-slate-600">Modern stack, responsive and fast.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
