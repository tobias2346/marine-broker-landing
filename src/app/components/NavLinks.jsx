'use client'
import { navLinks } from '@/utils';
import { scrollToSection } from '@/lib/utils';

const NavLinks = () => (
  <>
    {navLinks.map(item => (
      <a
        key={item.title}
        href={item.scroll}
        onClick={(e) => scrollToSection(e, item.scroll)}
        className='inline-flex min-h-11 items-center rounded-full px-4 font-semibold text-gray-700 transition-colors duration-200 hover:bg-primary/10 hover:text-primary'
      >
        {item.title}
      </a>
    ))}
  </>
)

export default NavLinks
