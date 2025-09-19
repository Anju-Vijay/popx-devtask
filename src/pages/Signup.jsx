import {Link} from "react-router-dom";
import InputFields from "../components/InputFields";

const Signup = () => {
  return (
    <div className=" w-full h-screen flex justify-center items-center bg-[#F5F5FF] ">
      <div className="h-full w-[375px] mt-10 flex flex-col border border-gray-200 rounded-md ">
        <div className="w-full h-full  p-5">
          <h1 className="text-xl font-semibold text-[#1D2226] mb-6 ">
            Create your PopX account
          </h1>
          <form action="" className="w-full flex flex-col h-full">
            <div className="flex flex-col gap-4 flex-1">
                <InputFields type={'text'} placeholder={'Enter your fullname'} title={'Full Name'}/>
                <InputFields type={'tel'} placeholder={'Enter your Phone number'} title={'Phone Number'}/>
                <InputFields type={'email'} placeholder={'Enter your email'} title={'Email Address'}/>
                <InputFields type={'password'} placeholder={'Enter password'} title={'Password'}/>
                <InputFields type={'text'} placeholder={'Enter your company name'} title={'Company Name'}/>
              <div className="flex flex-col gap-2">
                <p className="text-sm text-gray-800">
                  Are you an Agency?<span className="text-red-600 ml-1">*</span>
                </p>
                <div className="flex gap-5 text-sm text-gray-800">
                  <div className="flex gap-2">
                    <input
                      className="h-4 w-4 appearance-none rounded-full border border-gray-400 flex items-center justify-center after:hidden checked:after:block checked:after:h-2 checked:after:w-2 checked:after:rounded-full checked:after:bg-purple-700  "
                      type="radio"
                    />
                    <label htmlFor="">Yes</label>
                  </div>
                  <div className="flex gap-2">
                    <input
                      className="h-4 w-4 appearance-none rounded-full border border-gray-400 flex items-center justify-center after:hidden checked:after:block checked:after:h-2 checked:after:w-2 checked:after:rounded-full checked:after:bg-purple-700  "
                      type="radio"
                    />
                    <label htmlFor="">No</label>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-auto mb-20">
              <Link to='/profile'><button className=" w-full  bg-purple-700 text-white font-semibold p-2 cursor-pointer rounded text-white   ">
                Create Account
              </button></Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
