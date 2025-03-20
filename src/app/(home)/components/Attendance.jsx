import { attendanceCards } from "@/utils"
import { AttendenceCard } from "@/components"

/**
 * This component is responsible for rendering a section that provides
 * contact numbers for various insurers.
 */
const Attendance = () => {
  return (
    <section
      className="w-full py-20 px-4 gap-y-10 flex justify-center items-center bg-gradient-to-b from-gray-50 to-white"
      id="attendance"
    >
      <div className="w-11/12 md:w-5/6 xl:w-4/5 2xl:w-3/4 flex flex-col items-center gap-y-6">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            En caso de emergencia, <span className="text-primary">actúa rápidamente.</span>
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Los números que te proporcionamos a continuación son esenciales para recibir asistencia inmediata. Te
            recomendamos tenerlos a mano y utilizarlos solo en situaciones de emergencia.
          </p>
        </div>
        <div className="w-full max-w-7xl flex flex-wrap justify-center gap-6 md:gap-8">
          {
            attendanceCards.map(item => <AttendenceCard key={item.company} {...item} />)
          }
        </div>
      </div>
    </section>
  )
}

export default Attendance

