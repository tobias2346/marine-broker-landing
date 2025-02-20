'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import MobileDrawer from '@/app/components/MobileDrawer';
import Link from 'next/link';

export default function MenuButton () {

  const [openMobileDrawer, setOpenMobileDrawer] = useState(false);

  return (
    <div className='flex items-center gap-x-4'>
    <Link href='https://app.marinebroker.com.ar/auth/login' className='border-b-2 border-primary text-primary flex justify-center items-center md:text-sm xl:text-lg font-semibold hover:scale-110 transition-all duration-300 md:hidden'>Ingresar</Link>
      <button className='block md:hidden' onClick={() => setOpenMobileDrawer(true)} >
        <Image
          src={'/icons/menu.png'}
          alt='menu'
          width={25}
          height={100}
        />
      </button>
      {openMobileDrawer && <MobileDrawer setOpenDrawer={setOpenMobileDrawer} openDrawer={openMobileDrawer} />}
    </div>
  )
}
