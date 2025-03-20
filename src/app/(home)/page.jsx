import React from 'react'
import { Home, Attendance, Contact, About, Skills, Mapa } from '@/app/(home)'

const MainPage = () => {

  return (
    <section className='w-full h-auto flex flex-col items-center gap-y-48'>
      <Home />
      <About />
      <Skills />
      <Contact />
      <Mapa />
      <Attendance />
    </section>
  )
}

export default MainPage
