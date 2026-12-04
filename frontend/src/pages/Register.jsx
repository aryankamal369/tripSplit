import React from 'react'
import img from '../assets/loginBgImg.png'
import whiteImg from '../assets/whiteImg.png'
import Input from '../components/Input'
import { useNavigate } from 'react-router-dom'

const Register = () => {

  const navigate = useNavigate();

  const navigateToLogin = ()=>{
    navigate('/login')
  }


  return (
    <main className='relative h-screen w-full overflow-hidden'>

      {/* bg image */}
      <img src={img} className='absolute inset-0 h-full w-full object-cover ' /> 

      {/* main card */}
      <div className='absolute inset-0 z-10 flex items-center justify-center p-4'>
          <div className='relative w-[95%] md:w-[90%] max-w-6xl min-h-[500px] backdrop-blue-sm shadow-[0_10px_35px_rgba(0,0,0,0.99)] flex overflow-hidden rounded-2xl'>

            {/* left panel */}
            <div className='relative w-[90%] min-h-[500%] shrink-0'>
              <img src={whiteImg} className='hidden  sm:block sm:w-full sm:h-full object-fill absolute inset-0' />

              {/* Signup form */}
              <div className='relative z-10 p-10'>
                  <h1 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-[#1D2924] sm:text-6xl lg:text-[76px]">
                  Sign
                  <span className="italic text-[#607D65]">
                    Up
                  </span>
                </h1>
                <h3 className='font-serif text-md font-sm leading-[1.1] tracking-tight text-[#1D2924] sm:text-3xl lg:text-[36px]'>Create Your Account</h3>
                  <div className='flex flex-col gap-2 mt-5'>
                    <Input text={'text'} placeholder={'Username'}  />
                    <Input text={'email'} placeholder={'Email'}  />
                    <Input text={'password'} placeholder={'Password'}  />
                  </div>

                  <button
                  className="rounded-full bg-[#172B25] px-4 py-2 mt-5 text-md font-medium text-white transition hover:bg-[#355C49] font-serif">Create account
                  </button>

                  <p className='text-sm text-[#2b3531] mt-2 font-semibold font-serif'>Already Account? <span onClick={navigateToLogin} className='text-[#607D65] italic'>Login</span> </p>
                  
              </div>

            </div>

          </div>
      </div>


    </main>
  )
}

export default Register
