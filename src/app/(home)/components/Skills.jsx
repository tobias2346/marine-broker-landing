import Image from "next/image"
import { skills } from "@/utils"

/**
 * Services of Marine Broker, on the brand's purple background.
 */
const Skills = () => {
  return (
    <section className="w-full bg-primary px-5 py-16 text-white md:px-[6%] md:py-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {skills.map(({ imgSrc, title, description, alt, id }) => (
          <article key={id} className="rounded-2xl border border-white/25 p-8">
            <div className="mb-4 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white">
              <Image src={imgSrc} width={36} height={36} alt={alt} className="h-9 w-9" />
            </div>
            <h3 className="mb-3 text-lg font-bold">{title}</h3>
            <p className="leading-relaxed text-white/85">{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
