'use client'
import MobileDrawer from '@/app/components/MobileDrawer';
import Link from 'next/link';
import { UserRound } from 'lucide-react';

export default function MenuButton() {
  return (
    <div className='flex items-center gap-1 md:hidden'>
      <Link
        href='https://app.marinebroker.com.ar/auth/login'
        className='inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-secondary hover:text-gray-900'
      >
        <UserRound size={16} aria-hidden='true' />
        Ingresar
      </Link>
      <MobileDrawer />
    </div>
  )
}
