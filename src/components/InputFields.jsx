import React from 'react'

const InputFields = ({title,placeholder,type}) => {
  return (
    <div className="relative ">
        <label className="absolute bg-[#F5F5FF] px-2 left-3 top-[-10px]  text-sm font-medium text-purple-600">{title}</label>
        <input type={type} className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm  " placeholder={placeholder}/>
        </div>
  )
}

export default InputFields