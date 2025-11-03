'use client';
import Link from 'next/link'
import React, { useState } from 'react'
import NavItem from './NavItem';
import { User } from '@prisma/client';

interface NavbarProps {
    currentUser?: User | null;
}

const Navbar = ({currentUser}: NavbarProps) => {
    //nextjs 에서 기본컴포넌트는 서버컴포넌트->usestate같은 훅스 사용못함-> 사용하려면 맨위에 use client 꼭 명시 해줘야함
    const [menu, setMenu] = useState(false);

    console.log('currentUser',currentUser);

    const handleMenu = () => {
        setMenu(!menu);
    }
  return (
    <nav className='relative z-10 w-full bg-orange-500 text-white'>
        <div className='flex items-center justify-between mx-5 sm:mx-10 lg:mx-20'>
            <div className='flex items-center text-2xl h-14'>
                <Link href="/">Logo</Link>
            </div>
            {/* text-2xl:  sm:hidden = display none */}
            <div className='text-2xl sm:hidden'>
                {menu === false ? 
                <button onClick={handleMenu}>+</button> :
                <button onClick={handleMenu}>-</button>}
            </div>

{/* sm 보다 클때 보이게 */}
            <div className='hidden sm:block'>
                <NavItem currentUser={currentUser}/>
            </div>
        </div>
        {/* sm보다 클때 안보이게 */}
        <div className='block sm:hidden'>
                {(menu === false) ? null : <NavItem mobile/>}
        </div>
    </nav>
  )
}

export default Navbar