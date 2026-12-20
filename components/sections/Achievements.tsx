"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { Kicker } from "@/components/Shared";
import Modal from "@/components/ui/Modal";
import Lightbox from "@/components/ui/Lightbox";
import { achievements, type Achievement } from "@/lib/data";

export default function Achievements() {
  const [selected, setSelected] = useState<Achievement | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="achievements" className="relative py-[20vh]">
      <div className="mx-auto max-w-6xl px-6">
        <Kicker index="04" label="Achievements" />

        <h2 className="mt-10 font-display text-[clamp(2.2rem,5vw,4rem)] font-[500] leading-[1.02] tracking-tight text-bone">
          ACROSS THE <span className="text-acid">ARENA.</span>
        </h2>

        <motion.div
          className="mt-16 grid gap-6 md:grid-cols-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-15% 0px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
          }}
        >
          {achievements.map((a, idx) => (
            <motion.article
              key={a.title}
              variants={{
                hidden: { opacity: 0, y: 32 },
                show: { opacity: 1, y: 0, transition: { duration: 1.2, ease: EASE } },
              }}
              className="group flex h-full flex-col border border-white/8 bg-ink p-5 transition-all duration-500 hover:-translate-y-1 hover:border-acid/40 hover:shadow-[0_0_36px_-10px_rgba(198,255,0,0.18)] sm:p-6 md:p-7"
            >
              <span className="font-display text-4xl font-[500] text-white/10 transition-colors duration-500 group-hover:text-acid/30">
                {String(idx + 1).padStart(2, "0")}
              </span>

              <button
                type="button"
                aria-label={`Enlarge photo for ${a.title}`}
                className="group/img relative mt-5 block aspect-[16/9] w-full cursor-zoom-in overflow-hidden"
                onClick={() => setLightbox(a.photos[0])}
              >
                <img
                  src={a.photos[0]}
                  alt={a.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-60" />
              </button>

              <h3 className="mt-6 font-display text-lg leading-snug tracking-wide text-bone">
                {a.title}
              </h3>
              <p className="mt-3 text-xs font-light leading-relaxed text-silver">
                {a.desc}
              </p>

              <button
                onClick={() => setSelected(a)}
                className="mt-5 inline-flex min-h-10 w-fit items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-acid transition-colors hover:text-acid-bright"
                aria-label={`View details for ${a.title}`}
              >
                <span aria-hidden="true" className="h-px w-5 bg-acid/60" />
                View Details
              </button>

              <div className="mt-auto flex flex-wrap gap-2 border-t border-white/5 pt-5">
                {a.photos.map((ph, photoIndex) => (
                  <button
                    key={ph}
                    onClick={() => setLightbox(ph)}
                    aria-label={`Enlarge photo ${photoIndex + 1} for ${a.title}`}
                    className="group/thumb relative h-16 w-16 cursor-zoom-in overflow-hidden border border-white/10 transition-all duration-300 hover:border-acid"
                  >
                    <img
                      src={ph}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-110"
                    />
                  </button>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <article>
            <h3 className="max-w-[90%] font-display text-2xl leading-snug tracking-wide text-bone sm:text-3xl">
              {selected.title}
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {selected.photos.map((photo, photoIndex) => (
                <button
                  key={photo}
                  onClick={() => setLightbox(photo)}
                  aria-label={`Enlarge achievement photo ${photoIndex + 1}`}
                  className="group/photo relative aspect-[4/3] cursor-zoom-in overflow-hidden border border-white/10 bg-ash"
                >
                  <img
                    src={photo}
                    alt={`${selected.title}, photo ${photoIndex + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover/photo:scale-[1.04]"
                  />
                </button>
              ))}
            </div>
            {selected.video && (
              <video
                className="mt-5 aspect-video w-full border border-white/10 bg-ash"
                controls
                preload="metadata"
                playsInline
                aria-label={`${selected.title} video details`}
              >
                <source src={selected.video} type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            )}
            <p className="mt-6 border-t border-white/10 pt-5 text-sm font-light leading-[1.85] text-bone/90">
              {selected.desc}
            </p>
          </article>
        )}
      </Modal>

      <Lightbox src={lightbox} onClose={() => setLightbox(null)} />
    </section>
  );
}
