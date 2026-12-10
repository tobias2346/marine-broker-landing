'use client'
import Image from 'next/image';
import { navLinks } from '@/utils';
import { scrollToSection } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

//This component renders a drawer for navigation and authentication of the app, only in the mobile version.
const MobileDrawer = () => {

  return (
    <Sheet>
      <SheetTrigger className='inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-primary/10' aria-label='Abrir menú'>
        <Image
          src={'/icons/menu.png'}
          alt='Abrir menú'
          width={25}
          className='h-auto w-6'
          height={100}
        />
      </SheetTrigger>
      <SheetContent side='left' className='flex flex-col justify-start items-center gap-y-4 py-20'>
        <SheetTitle className='w-full'>
          <nav className='h-auto w-full flex flex-col justify-start items-start gap-y-4'>
            {
              navLinks.map(item => (
                <div key={item.title} className='flex flex-col items-start w-full gap-y-2'>
                  <button type='button' onClick={(e) => scrollToSection(e, item.scroll)}>
                    <h4 className='text-base font-semibold'>{item.title}</h4>
                  </button>
                  <span className='w-full h-px bg-gray-400' ></span>
                </div>
              ))
            }
          </nav></SheetTitle>
        <SheetFooter className='bottom-6 absolute'>
          <Image
            src={'/marineBroker/logo.png'}
            width={120}
            height={100}
            alt='Logo marine brokers'
            className='w-32'
          />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}


export default MobileDrawer;