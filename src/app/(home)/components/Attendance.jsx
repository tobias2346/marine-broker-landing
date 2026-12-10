import { attendanceCards } from "@/utils"
import { AttendenceCard } from "@/components"

/**
 * Emergency numbers of each insurer, on the brand's yellow background.
 */
const Attendance = () => {
  return (
    <section id="attendance" className="w-full scroll-mt-28 bg-secondary px-5 py-16 md:px-[6%] md:py-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <h2 className="text-[1.75rem] font-bold leading-tight md:text-4xl">En caso de emergencia, actúa rápidamente.</h2>
          <p className="mt-4 leading-relaxed">
            Los números que te proporcionamos a continuación son esenciales para recibir asistencia inmediata. Te
            recomendamos tenerlos a mano y utilizarlos solo en situaciones de emergencia.
          </p>
        </div>
        {attendanceCards.map(item => <AttendenceCard key={item.company} {...item} />)}
      </div>
    </section>
  )
}

export default Attendance
