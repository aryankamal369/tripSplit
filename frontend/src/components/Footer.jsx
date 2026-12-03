import React from 'react'

const Footer = () => {
  return (
    <footer className="border-t border-[#E2DCCF] px-6 py-5 sm:px-10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">

          <a href="/" className="font-serif text-xl font-bold text-[#23352A]">
            Trip<span className="italic font-normal text-[#71816D]">Split</span>
          </a>

          <p className="text-center text-xs text-[#85877C]">
            © 2026 Trip Split. Made for shared adventures.
          </p>

          <div className="flex gap-6 text-xs text-[#62685D]">
            <a href="#features" className="hover:text-[#54745A]">
              Features
            </a>
            <a href="#about" className="hover:text-[#54745A]">
              About
            </a>
          </div>

        </div>
      </footer>
  )
}

export default Footer
