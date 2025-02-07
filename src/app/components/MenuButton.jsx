'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import MobileDrawer from '@/app/components/MobileDrawer';

export default function MenuButton () {

  const [openMobileDrawer, setOpenMobileDrawer] = useState(false);

  return (
    <>
      <button className='block md:hidden' onClick={() => setOpenMobileDrawer(true)} >
        <Image
          src={'/icons/menu.png'}
          alt='menu'
          width={25}
          height={100}
        />
      </button>
      {openMobileDrawer && <MobileDrawer setOpenDrawer={setOpenMobileDrawer} openDrawer={openMobileDrawer} />}
    </>
  )
}
