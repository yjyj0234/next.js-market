import React from 'react'

interface ContainerProps {
    children: React.ReactNode
}
//props를 위한 타입 주기
const Container = ({children}: ContainerProps) => {
  return (
    <div
        className='
            max-w-[2520px]
            mx-auto
            xl:px-20
            md:px-10
            sm:px-2
            px-4
            py-6
        '
    >{children}</div>
  )
}

export default Container