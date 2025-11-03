import { User } from '@prisma/client';
import { signIn, signOut } from 'next-auth/react'
import Link from 'next/link'
import React from 'react'

interface NavItemProps {
  mobile?: boolean;
  currentUser?: User | null;

}
const NavItem = ({mobile,currentUser} : NavItemProps) => {
  
  

  //user의 아이디도 나올수있게(types 폴더 next-auth.d.ts)
  //  session?.user?.id
  return (
                                                                        // 만약 mobile이 prop으로 내려졌을때 
    <ul className={`text-md justify-center flex gap-4 w-full items-center ${mobile && "flex-col h-full"}`}>
        <li className='py-2 text-center border-b-4 cursor-pointer'><Link href="/admin">Admin</Link></li>
        <li className='py-2 text-center border-b-4 cursor-pointer'><Link href="/user">User</Link></li>
        {currentUser?
        <li className='py-2 text-center border-b-4'>
            <button 
            onClick={()=>signOut()}
             className='cursor-pointer'>SignOut</button>
        </li>
        :
        <li className='py-2 text-center border-b-4'>
          <button
          onClick={()=> signIn()}
          className='cursor-pointer'>
              Signin
            </button>
        </li>
        }

        
    </ul>
  )
}

export default NavItem