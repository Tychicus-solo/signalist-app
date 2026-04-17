'use client'


import { usePathname } from 'next/navigation';
import React from 'react'

const NavItems = () => {

    const pathname = usePathname();

    const isActive = (path: string) => {
      if (path === "/") return pathname === "/";

      return pathname.startsWith(path);
    };

  return (
 <ul className="flex flex-col sm:flex-row p-2 gap-3 sm:gap-10 font-medium">

 </ul>
  )
}

export default NavItems