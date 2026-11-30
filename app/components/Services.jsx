"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function Services() {
  const services = [
    {
      title: "Vehicle Wraps",
      desc: "Complete transformation with premium vinyl wraps in any color or finish",
      image: "https://res.cloudinary.com/dgumz7yur/image/upload/v1767652210/wraps_xmlfow.jpg",
    },
    {
      title: "Paint Protection Films",
      desc: "TPU self-healing films in 7.5 & 8.5 mils thickness for ultimate protection",
      image: "https://res.cloudinary.com/das3x6ips/image/upload/v1770744118/colored_ppf-80k_a4li9w.jpg",
    },
    {
      title: "Car LED's",
      desc: "Premium LED lighting upgrades for interior and exterior styling",
      image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
    },
    {
      title: "Engine Fluids",
      desc: "High-quality engine oils and fluids for optimal performance",
      image: "https://res.cloudinary.com/das3x6ips/image/upload/v1770745107/Service_parts-15k_p9pydu.jpg",
    },
    {
      title: "Transmission Fluids",
      desc: "Premium transmission fluids for smooth shifting and longevity",
      image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&q=80",
    },
    {
      title: "Laser Projectors",
      desc: "Custom laser door projectors with logos and designs",
      image: "https://res.cloudinary.com/das3x6ips/image/upload/v1770744118/projectors-20k_urbofq.jpg",
    },
    {
      title: "Window Tints",
      desc: "Professional window tinting for privacy, UV protection, and style",
      image: "https://res.cloudinary.com/das3x6ips/image/upload/v1770744115/chamelion_tints-13k_windscreen_ng0nwi.jpg",
    },
    {
      title: "Custom Accessories",
      desc: "Wide range of vehicle accessories for personalization and functionality",
      image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80",
    },
  ];

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    observer.observe(node);

    return () => {
      observer.unobserve(node);
    };
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#08090B] px-4 py-24 sm:px-6 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-12 h-72 w-72 rounded-full bg-[#FF1616]/[0.07] blur-[100px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-white/[0.025] blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#FF1616]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#FF1616] sm:text-xs">
              Premium Service Suite
            </p>
            <span className="h-px w-8 bg-[#FF1616]" />
          </div>
          <h2 className="text-4xl font-extrabold tracking-[-0.045em] text-[#F7F8FD] sm:text-5xl md:text-6xl">
            Built for{" "}
            <span className="text-[#FF1616]">performance</span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#A5A8AE] sm:text-base"
          >
            Expert automotive solutions, carefully selected and professionally installed to enhance every drive.
          </motion.p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 34 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              whileHover={{ y: -6 }}
              className="group relative min-h-[390px] overflow-hidden rounded-xl border border-[#34373D] bg-[#15171B] transition-all duration-500 hover:border-[#FF1616]/55"
            >
              <div className="relative h-52 overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="h-full w-full"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover grayscale-[12%]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#15171B] via-transparent to-black/10" />
                <div className="absolute left-4 top-4 flex items-center gap-2 border border-white/15 bg-[#08090B]/75 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white/75 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF1616]" />
                  0{idx + 1}
                </div>
              </div>

              <div className="relative flex min-h-[190px] flex-col p-5 sm:p-6">
                <h3 className="text-xl font-bold tracking-tight text-[#F7F8FD] transition-colors duration-300 group-hover:text-[#FF1616]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#A5A8AE]">
                  {service.desc}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="mt-auto flex items-center gap-2 pt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF1616]"
                >
                  Request this service
                  <svg
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>

              <div className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#FF1616] transition-transform duration-500 group-hover:scale-x-100" />
            </motion.article>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-3 border border-[#FF1616] bg-[#FF1616] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_16px_35px_rgba(255,22,22,0.18)] transition-all duration-300 hover:bg-[#D90F0F]"
          >
            <span className="relative z-10 flex items-center gap-2">
              Book Your Service
              <span aria-hidden="true">→</span>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}