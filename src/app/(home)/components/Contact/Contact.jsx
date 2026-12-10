import { ContactForm } from "@/app/(home)"

/**
 * Contact section: company contact details on the left, EmailJS form on the right.
 * The form limits sending to 3 emails per day (cookie) and shows toast feedback.
 */
const Contact = () => {
  return (
    <section
      id="contact"
      className="mx-auto grid w-full max-w-[1200px] scroll-mt-28 grid-cols-1 gap-12 px-5 py-16 md:grid-cols-2 md:px-6 md:py-24"
    >
      <div className="space-y-4 leading-relaxed">
        <h2 className="text-[2.25rem] font-bold leading-tight md:text-5xl">Contactanos</h2>
        <p>
          Para más información sobre nuestros servicios o para programar una consulta, por favor contáctenos.
          Estamos aquí para servirle y guiarle hacia la mejor protección del mercado.
        </p>
        <p>Gracias por considerar <span translate="no">Marine Broker</span> para sus necesidades de seguros.</p>
        <p>
          <strong>Email</strong><br />
          <a href="mailto:administracion@marinebroker.com.ar" className="break-all hover:text-primary">
            administracion@marinebroker.com.ar
          </a>
        </p>
        <p><strong>Dirección</strong><br />Leandro N. Alem 3463, Mar del Plata, Buenos Aires</p>
        <p><strong>Horario de atención</strong><br />Lun - Vie: 8:00 - 17:00</p>
      </div>
      <div className="rounded-3xl bg-white p-6 md:p-10">
        <h3 className="mb-4 text-2xl font-semibold">Envianos un mail</h3>
        <ContactForm />
      </div>
    </section>
  )
}

export default Contact
