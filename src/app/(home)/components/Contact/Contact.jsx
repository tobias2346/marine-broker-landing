import { ContactForm } from "@/app/(home)"

/**
 * @function Contact - This component is responsible for displaying a contact section with a form and email sending functionality using the EmailJS library.
 * The function sends the data entered by the user to Marine Broker's email.
 * It checks if the user has sent more than 3 emails per day using cookies, preventing spam.
 * The function provides feedback via toast notifications.
 */
const Contact = () => {
  return (
    <section id="contact" className="w-11/12 md:w-5/6 xl:w-4/5 2xl:w-3/4 flex flex-col md:flex-row gap-4">
      <div className="w-full md:w-1/2 flex flex-col gap-y-4 ">
        <div className="space-y-2">
          <h2 className="text-3xl md:text-4xl 2xl:text-5xl font-bold tracking-tight text-gray-900">Contactanos</h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </div>
        <p className="text-base text-gray-600 leading-relaxed">
          Para más información sobre nuestros servicios o para programar una consulta, por favor contáctenos.
          Estamos aquí para servirle y guiarle hacia la mejor protección del mercado.
        </p>
        <p className="text-base text-gray-600 leading-relaxed">
          Gracias por considerar <span className="text-primary font-semibold">Marine Broker</span> para sus
          necesidades de seguros.
        </p>
        <div className="mt-4 space-y-4 hidden md:block">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Teléfono</p>
              <a href="tel:2233000182" className="text-sm text-gray-600 hover:text-primary transition-colors">
                223 3000 182
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary"
              >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Email</p>
              <a
                href="mailto:administracion@marinebroker.com.ar"
                className="text-sm text-gray-600 hover:text-primary transition-colors"
              >
                administracion@marinebroker.com.ar
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full md:w-1/2 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-2xl font-semibold text-gray-900 mb-6">
          Envianos un <span className="text-primary">mail</span>
        </h3>
        <ContactForm />
      </div>
    </section>
  )
}

export default Contact

