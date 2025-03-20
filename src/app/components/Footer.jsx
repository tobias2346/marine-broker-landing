import Image from "next/image"
import { WppCircle } from "@/components"
import { Mail, MapPin, Phone } from "lucide-react"
import Link from "next/link"

//Render the app footer.
const Footer = () => {

  return (
    <footer className="w-full text-white bg-[#0B0814] px-16">
      <div className="max-w-7xl mx-auto md:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-6">
            <div className="flex items-center">
              <WppCircle />
              <h3 className="text-sm font-semibold ml-3 tracking-wide">HABLA CON NOSOTROS</h3>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs uppercase text-gray-400 font-medium tracking-wider">CONTACTO</h4>
              <div className="flex items-center gap-2 text-gray-200">
                <Mail size={16} className="text-primary/80" />
                <a
                  href="mailto:administracion@marinebroker.com.ar"
                  className="text-sm hover:text-primary transition-colors"
                >
                  administracion@marinebroker.com.ar
                </a>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs uppercase text-gray-400 font-medium tracking-wider">OFICINAS</h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-primary/80 mt-0.5" />
                <div>
                  <h6 className="text-sm font-semibold">Leandro N. Alem 3463</h6>
                  <p className="text-xs text-gray-300">Mar del Plata, Buenos Aires</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-200">
                <Phone size={16} className="text-primary/80" />
                <a href="tel:2233000182" className="text-sm hover:text-primary transition-colors">
                  223 3000 182
                </a>
              </div>
            </div>
          </div>
          <div className="w-full">
            <div className="rounded-lg overflow-hidden border border-gray-800 shadow-md h-[180px] md:h-[200px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3142.920867532163!2d-57.53703132323914!3d-38.02562424617748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9584ddcb16be77c3%3A0x3a19f7b37d457c49!2sLeandro%20N.%20Alem%203463%2C%20B7600%20Mar%20del%20Plata%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1716244241185!5m2!1ses!2sar"
                className="w-full h-full"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de la oficina"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto md:px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center">
              <Image
                src="/marineBroker/logo.png"
                width={40}
                priority
                height={40}
                alt="Logo Marine Brokers"
                className="w-9"
              />
              <p className="ml-3 text-xs text-gray-400">© 2025 Marine Brokers. Todos los derechos reservados.</p>
            </div>
            <div className="flex flex-col md:flex-row items-center text-xs gap-2 text-gray-400">
              <span>Desarrollado por</span>
              <span className="mx-2 hidden md:block">|</span>
              <Link
                href="https://www.linkedin.com/in/tobias-belfiore-26baa8271/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-200 hover:text-primary transition-colors mx-1 underline underline-offset-4 decoration-primary"
              >
                Tobias Belfiore
              </Link>
              <span className="mx-1">y</span>
              <Link
                href="https://www.linkedin.com/in/fernando-mancini"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-200 hover:text-primary transition-colors mx-1 underline underline-offset-4 decoration-primary"
              >
                Fernando Mancini
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer