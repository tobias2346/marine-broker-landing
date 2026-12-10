import Image from "next/image"
import { Phone } from "lucide-react"

/**
 * Ensures the label ends with a single colon.
 * "Asistencia automotor"  -> "Asistencia automotor:"
 * "Emergencias ART: "     -> "Emergencias ART:"
 */
const formatLabel = (label) => {
  const text = label.trim()
  return text.endsWith(":") ? text : `${text}:`
}

/**
 * Builds the link for a contact number: WhatsApp chat or phone call.
 * WhatsApp in Argentina uses the 549 prefix + area code + number.
 */
const getContactHref = (number, isWhatsApp) => {
  const digits = number.replace(/\D/g, "")
  return isWhatsApp ? `https://wa.me/549${digits}` : `tel:${digits}`
}

/**
 * Insurer card: company logo and name, plus its emergency and contact numbers.
 * The name is always shown as text, even if the logo fails to load.
 * Each number shows a phone or WhatsApp icon and is a link, so on mobile it opens the call or WhatsApp directly.
 */
const AttendanceCard = ({ company, companyAlt, companyImg, data }) => {
  return (
    <article className="rounded-2xl bg-white p-6">
      <Image
        src={companyImg}
        alt={companyAlt}
        width={160}
        height={56}
        className="h-14 w-auto max-w-full object-contain"
      />
      <h3 className="mb-4 mt-3 text-xl font-bold text-gray-900">{company}</h3>

      <dl className="flex flex-col gap-3">
        {data.map(({ title: label, subtitle: number, logo }) => {
          const isWhatsApp = logo?.includes("whatsapp")

          return (
            <div key={number} className="flex items-center gap-3">
              {/* Icon: WhatsApp logo for chats, phone for calls */}
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10" aria-hidden="true">
                {isWhatsApp ? (
                  <Image src="/brands/whatsapp.png" alt="" width={20} height={20} className="h-5 w-5" />
                ) : (
                  <Phone size={18} className="text-primary" />
                )}
              </span>
              <div>
                <dt className="text-sm text-gray-600">{formatLabel(label)}</dt>
                <dd>
                  <a
                    href={getContactHref(number, isWhatsApp)}
                    target={isWhatsApp ? "_blank" : undefined}
                    rel={isWhatsApp ? "noopener noreferrer" : undefined}
                    className="text-lg font-semibold text-gray-900 hover:text-primary"
                  >
                    {number}
                  </a>
                </dd>
              </div>
            </div>
          )
        })}
      </dl>
    </article>
  )
}

export default AttendanceCard