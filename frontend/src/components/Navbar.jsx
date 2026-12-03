import React from 'react'
import { useNavigate } from "react-router-dom";

const Navbar = () => {

    const navigate = useNavigate();

    const navigateTologin = ()=>{
      navigate('/login')
    }

    const navigateToRegister = ()=>{
      navigate('/register')
    }


  return (
    <nav className="flex items-center justify-between border-b border-black/10 py-3">

              <a href="/" className="text-2xl font-serif font-bold tracking-wide">
                Trip<span className="italic font-normal text-[#54745A]">Split</span>
                <span className="ml-1 text-xs">®</span>
              </a>

              <div className="hidden items-center gap-8 text-sm font-medium tracking-wide text-[#454940] lg:flex">
                <a href="#features" className="transition hover:text-[#54745A]">
                  Features
                </a>
                <a href="#how-it-works" className="transition hover:text-[#54745A]">
                  How It Works
                </a>
                <a href="#about" className="transition hover:text-[#54745A]">
                  About Us
                </a>
              </div>

              <div className="flex items-center gap-4 sm:gap-7">
                <button 
                onClick={navigateTologin}
                className="text-sm font-semibold text-[#333A34] hover:text-[#54745A] cursor-pointer">Login</button>

                <button 
                onClick={navigateToRegister}
                className="rounded-full bg-[#172B25] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#355C49]">Plan My Trip <span className="ml-2">→</span>
                </button>
              </div>

            </nav>
  )
}

export default Navbar
