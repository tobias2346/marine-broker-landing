import React from 'react'
import Image from 'next/image'

//This component is responsible for rendering the home section.
const Home = () => {

  return (
    <section className='w-full h-[90vh] flex flex-col justify-start items-center relative bg-[#0B0814]' id='home'>
      <Image
        src={'/backGrounds/puerto.jpg'}
        fill
        className='object-cover'
        alt='bg image'
        quality={100}
      />
      <header className='z-10 h-full w-full flex flex-col justify-center items-center bg-black bg-opacity-40'>
        <h1 className='font-bold text-white text-3xl md:text-5xl 2xl:text-7xl'>MARINE BROKER</h1>
        <h4 className='font-medium text-base md:text-xl 2xl:text-2xl text-yellow-400'>Especialistas en seguros marítimos</h4>
      </header>
    </section>
  )
}

export default Home