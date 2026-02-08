"use client";

import { FadeImage } from "@/components/fade-image";
import { useEffect, useRef } from "react";

const features = [
  {
    title: "Team Management",
    description: "Innovation",
    type: "video", // Special type for video
    video: "/motion.mp4",
  },
  {
    title: "File storage",
    description: "Performance",
    type: "video", // Special type for video
    video: "/motion2.mp4",
  },
  {
    title: "Worklogs Traking",
    description: "Durability",
    type: "video", // Special type for video
    video: "/motion3.mp4",
  },

];

export function FeaturedProductsSection() {
  return (
    <section id="technology" className="bg-background">
      {/* Section Title */}
      <div className="px-6 py-20 text-center md:px-12 md:py-28 lg:px-20 lg:py-32 lg:pb-20">
        <h2 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl lg:text-5xl">
          Kardon Driven by Innovation.

          <br />
          Enhanced by AI.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-sm text-muted-foreground">
          Technology
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 gap-4 px-6 pb-20 md:grid-cols-3 md:px-12 lg:px-20">
        {features.map((feature) => (
          <div key={feature.title} className="group">
            {/* Media - Video or Image */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              {feature.type === "video" ? (
                <VideoPlayer src={feature.video} title={feature.title} />
              ) : (
                <FadeImage
                  src="/placeholder.svg"
                  alt={feature.title}
                  fill
                  className="object-cover group-hover:scale-105"
                />
              )}
            </div>

            {/* Content */}
            <div className="py-6">
              <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">
                {feature.description}
              </p>
              <h3 className="text-foreground text-xl font-semibold">
                {feature.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Link */}
      <div className="flex justify-center px-6 pb-28 md:px-12 lg:px-20">

      </div>
    </section>
  );
}

function VideoPlayer({ src, title }: { src: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(e => console.log("Autoplay prevented:", e));
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 } // Trigger when 50% of the video is visible
    );

    if (video) {
      observer.observe(video);
    }

    return () => {
      if (video) {
        observer.unobserve(video);
      }
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      playsInline
      className="w-full h-full object-cover"
      aria-label={`${title} video`}
    >
      Your browser does not support the video tag.
    </video>
  );
}
