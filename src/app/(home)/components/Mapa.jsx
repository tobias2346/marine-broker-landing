import { MapPin, Navigation, Phone } from "lucide-react"

/**
 * This component is responsible for rendering a map with the location of the Marine Broker office.
 */
const Mapa = () => {
  return (
    <section className="w-full bg-gradient-to-b flex justify-center items-center gap-y-8 py-10 from-gray-50 to-white">
      <div className="w-11/12 md:w-5/6 xl:w-4/5 2xl:w-3/4 flex flex-col gap-y-6">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">¿Dónde encontrarnos?</h2>
        <div className="w-20 h-1 bg-primary rounded-full"></div>
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center gap-3 h-24 w-full md:w-1/3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <MapPin size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Dirección</p>
              <h3 className="font-semibold text-gray-900">Leandro N. Alem 3463</h3>
              <p className="text-sm text-gray-600">Mar del Plata, Buenos Aires</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center gap-3 h-24 w-full md:w-1/3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Phone size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Teléfono</p>
              <h3 className="font-semibold text-gray-900">
                <a href="tel:2233000182" className="hover:text-primary transition-colors">
                  223 3000 182
                </a>
              </h3>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center gap-3 h-24 w-full md:w-1/3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Navigation size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Horario de atención</p>
              <h3 className="font-semibold text-gray-900">Lun - Vie: 9:00 - 18:00</h3>
              <p className="text-sm text-gray-600">Sábados: Cerrado</p>
            </div>
          </div>
        </div>
        <div className="w-full overflow-hidden rounded-xl shadow-md border border-gray-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3142.920867532163!2d-57.53703132323914!3d-38.02562424617748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9584ddcb16be77c3%3A0x3a19f7b37d457c49!2sLeandro%20N.%20Alem%203463%2C%20B7600%20Mar%20del%20Plata%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1716244241185!5m2!1ses!2sar"
            className="w-full h-96 md:h-[500px]"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de Marine Broker"
          ></iframe>
        </div>
        <div className="mt-6 text-center">
          <a
            href="https://www.google.com/maps/dir//Leandro+N.+Alem+3463,+B7600+Mar+del+Plata,+Provincia+de+Buenos+Aires/@-38.0256242,-57.5370313,17z/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white font-medium rounded-md hover:bg-primary/90 transition-colors"
          >
            <Navigation size={16} />
            Cómo llegar
          </a>
        </div>
      </div>
    </section>
  )
}

export default Mapa

