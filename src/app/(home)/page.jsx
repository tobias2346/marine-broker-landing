import React from 'react'
import { Home, Attendance, Contact, About, Skills } from '@/app/(home)'

const MainPage = () => {
  return (
    <div className='flex w-full flex-col bg-gray-100 text-gray-900'>
      <Home />
      <About />
      <Skills />
      <Contact />
      <Attendance />
    </div>
  )
}

export default MainPage
