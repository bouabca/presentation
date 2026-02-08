"use client";

import Image from "next/image";

export function TestimonialsSection() {
  return (
    <section id="about" className="bg-background">
      {/* Large Text Statement */}
      <div className="px-6 py-24 md:px-12 md:py-32 lg:px-20 lg:py-40">
        <p className="mx-auto max-w-5xl text-2xl leading-relaxed text-foreground md:text-3xl lg:text-[2.5rem] lg:leading-snug">
         Our AI collaboration tool combines intelligent automation with real-time teamwork — designed for focused teams who refuse to compromise on clarity, speed, or productivity.
        </p>
      </div>

      {/* About Image */}
      <div className="relative h-screen  w-full">
        <Image
          src="/mouttas.png"
          alt="Mountain peaks at sunrise"
          fill
          className="object-cover object-bottom"
        />
      </div>
    </section>
  );
}
