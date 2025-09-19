import {Link} from "react-router-dom";

const Login = () => {
  return (
    <div className=' w-full h-screen mt-10 mb-10  '>
        <div className='w-1/2 h-full m-auto border border-gray-200 bg-[#F5F5F]'>
            <div className='w-full flex flex-col items-start p-5'>
                <h1 className='font-bold text-2xl text-gray-900'>Signin to your PopX account</h1>
                <p className='text-sm text-gray-500'>Lorem ipsum dolor sit amet,<br/>consectur adipiscing elit.</p>
                <form action="" className='w-full mt-6 flex flex-col gap-4'>
                    <div className=' relative'>
                        <label className='absolute bg-white px-2 left-3 top-[-10px]  text-sm font-medium text-purple-600' htmlFor="">Email Address</label>
                        <input type="email"  className='w-full rounded-md border border-gray-300 px-3 py-2 text-sm  ' placeholder='Enter email address'/>
                    </div>
                    <div className='flex-flex-col relative'>
                        <label className='absolute bg-white px-2 left-3 top-[-10px]  text-sm font-medium text-purple-600' htmlFor="">Password</label>
                        <input type="password" className='w-full rounded-md border border-gray-300 px-3 py-2 text-sm  ' placeholder='Enter password'/>
                    </div>
                    <Link to='/profile'><button className='w-full bg-purple-200 text-white font-semibold p-2 bg-blue-700 cursor-pointer rounded text-white hover:bg-purple-800  '>Login</button></Link>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Login