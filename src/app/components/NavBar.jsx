import Image from 'next/image';
import React from 'react'
import Link from 'next/link';
import NavLinks from './NavLinks';
import MenuButton from './MenuButton';

//This component renders the app nav bar. 
//In desktop version, the component have navigation and authentication.
//In mobile versions, the component have authentication and a button to render a drawer

export default function NavBar() {

  return (
    <header className='w-full h-20 flex justify-between items-center p-4 md:px-10 bg-white border-b-2'>
      <Image
        src={'/marineBroker/logo.png'}
        width={110}
        height={100}
        className='w-28'
        alt='Marine Broker – logo'
        priority
      />
      <MenuButton />
      <nav className='hidden md:flex items-center gap-x-6 w-auto'>
        <NavLinks />
        <Link href='https://app.marinebroker.com.ar/auth/login' className='border-b-2 border-primary text-primary flex justify-center items-center text-base xl:text-lg font-semibold hover:scale-110 transition-all duration-300'>Ingresar</Link>
      </nav>
    </header>
  )
}
