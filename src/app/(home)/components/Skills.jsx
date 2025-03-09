import Image from 'next/image'
import React from 'react'
import { skills } from '@/utils'

//This component is responsible for displaying a group of skills that Marine Broker possesses.
const Skills = () => {

  return (
    <section className='w-full h-auto flex flex-col justify-center items-center bg-gray-200 px-8 py-12 md:py-24 gap-y-8'>
      <Image
        src={'/marineBroker/TitleMarineBrokersBlack.png'}
        width={600}
        height={100}
        alt='Skills main image'
        className='w-101 md:w-99 2xl:w-101'
      />
      <div className='h-auto w-full 2xl:w-5/6 flex justify-around md:items-center flex-wrap 2xl:flex-nowrap ' >
        {
          skills.map(({ imgSrc, title, description, alt, id }) => (
            <article key={id} className='w-full md:w-2/5 xl:w-1/4 h-60 flex flex-col items-center gap-y-2'>
              <div className='w-24 h-24 lg:w-32 lg:h-32 bg-gray-300 shadow rounded-full flex justify-center items-center'>
                <Image
                  src={imgSrc}
                  width={60}
                  height={60}
                  alt={alt}
                  className='w-1/2'
                />
              </div>
              <h4 className='text-center font-semibold text-base 2xl:text-lg'>{title}</h4>
              <p className='text-center text-gray-800 font-semibold text-xs 2xl:text-sm md:mx-2'>{description}</p>
            </article>
          ))
        }
      </div>
    </section>
  )
}

export default Skills