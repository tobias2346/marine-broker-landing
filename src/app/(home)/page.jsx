import React from 'react'
import { Home, Attendance, Contact, About, Skills, Mapa } from '@/app/(home)'

const MainPage = () => {

  return (
    <main className='w-full h-auto flex flex-col items-center gap-y-28'>
      <Home />
      <Attendance />
      <Skills />
      <About />
      <Mapa />
      <Contact />
    </main>
  )
}

export default MainPage
