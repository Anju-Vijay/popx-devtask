import {Link} from 'react-router-dom'

const Home = () => {
  return (
    <div className=' w-full h-screen mt-10 mb-10  '>
        <div className='w-1/2 h-full m-auto border border-gray-200 bg-[#F5F5F]  relative'>
            <div className='w-full flex flex-col items-start absolute bottom-0 p-5'>
                <h1 className='font-bold text-2xl text-gray-900'>Welcome to PopX</h1>
                <p className='text-sm text-gray-500'>Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit.</p>
                <div className='w-full flex flex-col items-center gap-2 mt-3'>
                    <Link to='/signup' className='w-full block'><button className='w-full bg-purple-700 text-white font-semibold p-2 bg-blue-700 cursor-pointer rounded text-white hover:bg-purple-800  '>Create Account</button></Link>
                    <Link to='/login' className='w-full block' ><button className='w-full bg-purple-200 text-sm font-semibold text-black p-2 bg-blue-700 cursor-pointer rounded '>Already Registered? Login</button></Link>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Home