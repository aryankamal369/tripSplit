import React from 'react'

const Input = ({text, placeholder}) => {
  return (
    <input type={text} placeholder={placeholder} className='max-w-[300px] mt-2 bg-[#dae0db] text-[#172219] border-none outline-none px-4 py-2 shadow-sm rounded-full' />
  )
}

export default Input
