"use client"

import { motion } from "framer-motion"

const brands = [
  "Flowtech",
  "Axel & Co.",
  "Núcleo Varejo",
  "Orbital",
  "Vertiga",
  "Maré Labs",
  "Arco Capital",
  "Fibra+",
]

export function LogosStrip() {
  return (
    <section id="clientes" className="relative border-t border-white/[0.06] bg-[#0A0C10] py-14">
      <div className="mx-auto w-full max-w-6xl px-5">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-[12px] uppercase tracking-[0.18em] text-muted-foreground"
        >
          Times que escalam com LeadFlow AI
        </motion.p>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 md:grid-cols-8">
          {brands.map((b, i) => (
            <motion.div
              key={b}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 0.75, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="text-center font-mono text-[13px] tracking-tight text-muted-foreground transition-all duration-200 hover:scale-105 hover:text-foreground hover:opacity-100"
            >
              {b}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
