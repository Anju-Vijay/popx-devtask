import React from 'react'

const Signup = () => {
  return (
    <div className=' w-full h-screen '>
        <div className='w-1/2 h-full mt-10 mb-10 border border-gray-200 bg-[#F5F5FF] '>
            <div className='w-full h-full flex flex-col items-start p-5 '>
                <h1 className='font-bold text-2xl text-gray-900 '>Create your PopX account</h1>
                <form action="" className='w-full h-full mt-6 flex flex-col gap-4 relative '>
                    <div className='relative '>
                        <label className='absolute bg-[#F5F5FF] px-2 left-3 top-[-10px]  text-sm font-medium text-purple-600' htmlFor="">Full Name</label>
                        <input type="email"  className='w-full rounded-md border border-gray-300 px-3 py-2 text-sm  ' placeholder='Enter Full Name'/>
                    </div>
                    <div className=' relative'>
                        <label className='absolute bg-[#F5F5FF] px-2 left-3 top-[-10px]  text-sm font-medium text-purple-600' htmlFor="">Phone Number</label>
                        <input type="email"  className='w-full rounded-md border border-gray-300 px-3 py-2 text-sm  ' placeholder='Enter Phone Number'/>
                    </div>
                    
                    <div className=' relative'>
                        <label className='absolute bg-[#F5F5FF] px-2 left-3 top-[-10px]  text-sm font-medium text-purple-600' htmlFor="">Email Address</label>
                        <input type="email"  className='w-full rounded-md border border-gray-300 px-3 py-2 text-sm  ' placeholder='Enter email address'/>
                    </div>
                    <div className='flex-flex-col relative'>
                        <label className='absolute bg-[#F5F5FF] px-2 left-3 top-[-10px]  text-sm font-medium text-purple-600' htmlFor="">Password</label>
                        <input type="password" className='w-full rounded-md border border-gray-300 px-3 py-2 text-sm  ' placeholder='Enter password'/>
                    </div>
                    <div className=' relative'>
                        <label className='absolute bg-[#F5F5FF] px-2 left-3 top-[-10px]  text-sm font-medium text-purple-600' htmlFor="">Company Name</label>
                        <input type="email"  className='w-full rounded-md border border-gray-300 px-3 py-2 text-sm  ' placeholder='Enter Your Company Name'/>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <p className='text-sm text-gray-800'>Are you an Agency?<span className="text-red-600 ml-1">*</span></p>
                        <div className='flex gap-5 text-sm text-gray-800'>
                            <div className='flex gap-2'>
                                <input className='h-4 w-4 appearance-none rounded-full border border-gray-400 flex items-center justify-center after:hidden checked:after:block checked:after:h-2 checked:after:w-2 checked:after:rounded-full checked:after:bg-purple-700  ' type="checkbox" />
                                <label htmlFor="">Yes</label>
                            </div>
                            <div className='flex gap-2'>
                                <input className='h-4 w-4 appearance-none rounded-full border border-gray-400 flex items-center justify-center after:hidden checked:after:block checked:after:h-2 checked:after:w-2 checked:after:rounded-full checked:after:bg-purple-700  ' type="checkbox" />
                                <label htmlFor="">No</label>
                            </div>
                            
                        </div>
                    </div>
                    <div className='w-full absolute bottom-0 '>
                        <button  className='w-full  bg-purple-700 text-white font-semibold p-2 bg-blue-700 cursor-pointer rounded text-white   '>Create Account</button>
                    </div>
                    
                </form>
            </div>
        </div>
    </div>
  )
}

export default Signup