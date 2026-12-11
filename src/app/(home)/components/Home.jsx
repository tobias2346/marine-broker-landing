"use client"
import Image from "next/image"
import { motion } from "framer-motion"
import { scrollToSection } from "@/lib/utils"

/**
 * Hero section: port photo with dark overlay, title and two calls to action.
 */
const Home = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[560px] w-full items-center overflow-hidden bg-primary px-5 py-16 text-white md:min-h-[640px] md:px-[6%]"
    >
      <Image
        src="/backGrounds/puertoB.jpeg"
        fill
        sizes="100vw"
        className="object-cover"
        alt="Puerto marítimo con buques de carga – seguros marítimos Marine Broker"
        priority
      />
      <div className="absolute inset-0 bg-black/50" aria-hidden="true"></div>
      <motion.div
        className="relative w-full max-w-[760px]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-[3.25rem] font-bold leading-[0.95] md:text-8xl">
          MARINE <span className="text-primary">BROKER</span>
        </h1>
        <h2 className="mt-5 text-xl font-semibold md:text-[1.75rem] text-secondary">
          Especialistas en seguros marítimos
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/90 md:text-lg">
          Protegemos tus activos marítimos con soluciones de seguros personalizadas y respaldadas por los mejores
          profesionales del sector.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "#contact")}
            className="rounded-full bg-primary px-7 py-3.5 font-semibold text-white transition-colors hover:bg-secondary"
          >
            Contactanos
          </a>
          <a
            href="#about"
            onClick={(e) => scrollToSection(e, "#about")}
            className="rounded-full border border-white px-7 py-3.5 text-white transition-colors hover:bg-white/15"
          >
            Conoce más
          </a>
        </div>
      </motion.div>
    </section>
  )
}

export default Home
