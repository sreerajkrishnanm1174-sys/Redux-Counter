import React from 'react'
import { useSelector } from 'react-redux'

function Header() {
    const count = useSelector((state)=>state.counter)
  return (
    <div className='w-full h-[100px] flex justify-center items-center bg-amber-800 text-5xl text-amber-50 font-bold font-mono text-center '  >
           count - {count}
    </div>
  )
}

export default Header