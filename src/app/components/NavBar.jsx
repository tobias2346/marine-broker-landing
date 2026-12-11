import Image from 'next/image';
import Link from 'next/link';
import NavLinks from './NavLinks';
import MenuButton from './MenuButton';
import { UserRound } from 'lucide-react';

// Floating pill navbar, fixed to the top while scrolling.
// Desktop: links + "Ingresar". Mobile: "Ingresar" + drawer (MenuButton).
export default function NavBar() {
  return (
    <header className='sticky top-0 z-30 w-full bg-gray-100 px-4 py-3 md:px-[6%] md:py-4'>
      <div className='mx-auto flex max-w-[1200px] items-center justify-between gap-3 rounded-full bg-white py-2 pl-5 pr-2 shadow-[0_6px_24px_rgba(85,24,160,0.12)] md:pl-7'>
        <Image
          src='/marineBroker/logo.png'
          width={112}
          height={51}
          className='h-auto w-[88px] md:w-28'
          alt='Marine Broker – logo'
          priority
        />
        <MenuButton />
        <nav aria-label='Principal' className='hidden items-center gap-1 md:flex'>
          <NavLinks />
          <Link
            href='https://app.marinebroker.com.ar/auth/login'
            className='ml-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-white transition-colors duration-200 hover:bg-secondary hover:text-gray-900'
          >
            <UserRound size={18} aria-hidden='true' />
            Ingresar
          </Link>
        </nav>
      </div>
    </header>
  )
}
