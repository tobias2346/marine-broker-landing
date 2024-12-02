import Image from 'next/image'
import React from 'react'
import { skills } from '@/utils'

//This component is responsible for displaying a group of skills that Marine Broker possesses.
const Skills = () => {

  return (
    <main className='w-full h-auto flex flex-col justify-center items-center bg-gray-200 px-8 py-24 gap-y-8'>
      <section className='h-auto w-full flex flex-col justify-center items-center'>
        <Image
          src={'/marineBroker/TitleMarineBrokersBlack.png'}
          width={500}
          height={100}
          alt='bg image'
          quality={100}
        />
      </section>
      <section className='h-100 md:h-60 w-full 2xl:w-5/6 flex justify-around md:items-center flex-wrap md:flex-nowrap' >
        {
          skills.map(({ imgSrc, title, description, alt, id }) => (
            <article key={id} className='w-1/2 md:w-1/4 h-60 flex flex-col items-center gap-y-2'>
              <div className='w-20 h-20 lg:w-24 lg:h-24 xl:h-28 xl:w-28 2xl:w-32 2xl:h-32 bg-gray-300 shadow rounded-full flex justify-center items-center'>
                <Image
                  src={imgSrc}
                  width={60}
                  height={60}
                  alt={alt}
                  className='w-1/2'
                />
              </div>
              <h4 className='text-center font-semibold text-xxs lg:text-xs 2xl:text-lg'>{title}</h4>
              <p className='text-center font-semibold text-xxxs lg:text-xxs 2xl:text-xs mx-2'>{description}</p>
            </article>
          ))
        }
      </section>
    </main>
  )
}

export default Skills