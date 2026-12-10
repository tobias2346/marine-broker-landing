import Image from "next/image"
import { skills } from "@/utils"

/**
 * This component is responsible for displaying a group of skills that Marine Broker possesses.
 */
const Skills = () => {
  return (
    <section className="w-full flex justify-center items-center py-12 px-4 bg-gradient-to-b from-gray-100 to-gray-300">
      <div className="w-11/12 md:w-5/6 xl:w-4/5 2xl:w-3/4 flex flex-col items-center gap-y-12 md:gap-y-16">
        <Image
          src="/marineBroker/TitleMarineBrokersBlack.png"
          width={600}
          height={100}
          alt="Marine Broker – broker de seguros marítimos"
          className="w-full md:max-w-xl xl:max-w-2xl"
          priority
        />
        <div className="w-full flex justify-around flex-wrap items-center gap-y-4">
          {
            skills.map(({ imgSrc, title, description, alt, id }) => <article
              key={id}
              className="w-11/12 md:w-2/5 xl:w-[23%] md:h-72 xl:h-80 flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-md border border-gray-100 transition-all duration-300 hover:shadow-lg hover:border-primary/20 group gap-y-2"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-100 rounded-full flex items-center justify-center shadow-sm group-hover:bg-primary/10 duration-300">
                <Image
                  src={imgSrc || "/placeholder.svg"}
                  width={60}
                  height={60}
                  alt={alt}
                  className="w-1/2 transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary duration-300">
                {title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
            </article>
            )
          }
        </div>
      </div>
    </section>
  )
}

export default Skills

