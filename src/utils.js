//HOME 
export const attendanceCards = [
  {
    company: 'Sancor',
    companyAlt : 'Logo de Sancor Seguros',
    link : 'https://www.sancorseguros.com.ar/',
    companyImg: '/logos/sancor-con-fondo.png',
    data: [
      {
        logo: '/icons/phone.png',
        title: 'Denuncia de Siniestros Automotor:',
        subtitle: '0800 777 4643'
      },
      {
        logo: '/icons/phone.png',
        title: 'Emergencias médicas (integro): ',
        subtitle: '0800 555 2850'
      },
      {
        logo: '/icons/phone.png',
        title: 'Asistencia al vehículo y personas:',
        subtitle: '0800 333 2766'
      },
    ],
  },
  // {
  //   company: 'Cio',
  //   companyImg: '/logos/allianz.png',
  //   data: [
  //     {
  //       logo: '/icons/phone.png',
  //       title: 'Consultas y reclamos ART: ',
  //       subtitle: '0-800-999-4652'
  //     },
  //     {
  //       logo: '/icons/phone.png',
  //       title: 'Asistencia automotor: ',
  //       subtitle: '0-800-999-0002'
  //     },
  //     {
  //       logo: '/brands/whatsapp.png',
  //       title: 'Asistencia Embarcaciones: ',
  //       subtitle: '+54 911-3251-222'
  //     }
  //   ],
  // },
  {
    company: 'La Holando',
    companyAlt : 'Logo de La Holando Sudamericana',
    link : 'https://www.laholando.com/',
    companyImg: '/logos/laHolando-con-fondo.jpg',
    data: [
      {
        logo: '/icons/phone.png',
        title: 'Emergencias ART:',
        subtitle: '0-800-999-9719'
      },
      {
        logo: '/icons/phone.png',
        title: 'Asistencia automotor',
        subtitle: '0-800-999-0002'
      },
      {
        logo: '/icons/phone.png',
        title: 'Teléfono:',
        subtitle: '011 4321-7600'
      }
    ],
  },
  {
    company: 'Prevencion Art',
    link :  'https://www.prevencionart.com.ar/',
    companyAlt : 'Logo de Prevención ART',
    companyImg: '/logos/prevencion.png',
    data: [
      {
        logo: '/icons/phone.png',
        title: 'Emergencias médicas:',
        subtitle: '0800 4444 278'
      },
      {
        logo: '/icons/phone.png',
        title: 'Consultas:',
        subtitle: '0800 5555 278'
      },
      {
        logo: '/brands/whatsapp.png',
        title: 'Consultas vía WhatsApp:',
        subtitle: '3493 66 1916'
      }
    ]
  }
]

export const skills = [
  {
    imgSrc: '/icons/insurance.png',
    title: 'Asegurados',
    description: 'Nuestros clientes cuentan con un servicio personalizado y especializado lo cual genera relaciones de largo plazo',
    alt: 'Ícono de atención personalizada a asegurados',
    id: 0
  },
  {
    imgSrc: '/icons/administrative.png',
    title: 'Administración de riesgos',
    description: 'Nos ocupamos de la cotización, comparación, contratación, actualización y renovación de tus pólizas',
    alt: 'Ícono de administración de riesgos y pólizas',
    id: 1
  },
  {
    imgSrc: '/icons/innovation.png',
    title: 'Innovación',
    description: 'Contamos con un innovador sistema de gestión de pólizas con un rápido acceso en la misma página',
    alt: 'Ícono de innovación en gestión de pólizas',
    id: 2
  },
  {
    imgSrc: '/icons/academic.png',
    title: 'Capacitación y asesoramiento',
    description: 'Mediante unos simples pasos visualizarás todas tus pólizas y las podrás descargar y compartir ',
    alt: 'Ícono de capacitación y asesoramiento en seguros',
    id: 3
  }
]

export const contactInputs = [
  {
    name: 'user_name',
    title: 'Nombre completo',
    placeHolder: 'Escribe tu nombre',
    minlength: '1',
    maxlength: '30',
    required: true,
    width: 'w-full',
  },
  {
    name: 'user_email',
    title: 'Email',
    placeHolder: 'example@email.com...',
    type: 'email',
    minlength: '8',
    maxlength: '48',
    required: true,
    width: 'w-full',
  },
]
//GENERAL
export const navLinks = [
  {
    title: 'Útiles',
    scroll: '#attendance',
    offset: 150
  },
  {
    title: 'Contacto',
    scroll: '#contact',
    offset: 0
  },
  {
    title: 'Nosotros',
    scroll: '#about',
    offset: 100
  }
]
