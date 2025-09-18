import React from 'react'

const Login = () => {
  return (
    <div className=' w-full h-screen mt-10 mb-10  '>
        <div className='w-1/2 h-full m-auto border border-gray-200 bg-[#F5F5F]'>
            <div className='w-full flex flex-col items-start p-5'>
                <h1 className='font-bold text-2xl text-gray-900'>Signin to your PopX account</h1>
                <p className='text-sm text-gray-500'>Lorem ipsum dolor sit amet,<br/>consectur adipiscing elit.</p>
                <form action="">
                    <div className='relative'>
                        <label className='absoute' htmlFor="">Email Address</label>
                        <input className='p-2' type="email" placeholder='Enter email address'/>
                    </div>
                    <div>
                        <label htmlFor="">Email Address</label>
                        <input type="email" />
                    </div>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Login