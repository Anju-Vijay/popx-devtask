import React from 'react'
import profile from '../assets/Profile.png'
import cam from '../assets/cam.png'

const Profile = () => {
  return (
        <div className=' w-full min-h-screen flex justify-center items-center  bg-gray-100 '>
        <div className=' h-full w-[375px] min-h-[812px]  flex flex-col border border-gray-200  mt-10 mb-10 '>
            {/* Header */}
            <header className='w-full p-5 bg-white '>
                <h1 className='text-[15px] font-medium text-[#1D2226]'>Account Settings</h1>
            </header>
            <main className='flex-1 '>
            {/* Profile Section */}
            <div className='flex p-3 gap-4'>
               {/* Profile Image with camera button */}
                <div className='relative'>
                    <img className='w-14 h-14 rounded-full object-cover' src={profile} alt="Profile" />
                    <div className='absolute bottom-0 right-0 bg-purple-600 p-1 rounded-full'>
                        <img className='w-3 h-3 object-contain' src={cam} alt="" />
                    </div>
                </div>
                 {/* User Details */}
                <div>
                    <h3 className='text-[15px] font-medium text-[#1D2226]'>Marry Doe</h3>
                    <p className='text-[14px]  text-gray-500 '>Marry@Gmail.com</p>
                </div>
            </div>
            <div className='flex px-3 mt-2 text-[14px] text-gray-500'>
                <p className='text-sm '>Lorem ipsum Dolor Sit Amet. Conseteur Sapipscing Elitr. Sed Diam Nonumy Eirnod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat. Sed Diam</p>
            </div>
            <hr className=' border-t border-dashed border-gray-400 my-8 ' />
            </main>
            <footer  className='border-t border-dashed border-gray-400 my-20' />
        </div>
    </div>
  )
}

export default Profile