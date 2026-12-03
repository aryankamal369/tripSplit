
import React from 'react'
import Navbar from '../components/Navbar'
import { useNavigate } from 'react-router-dom'
import MiniFeatures from '../components/MiniFeatures'
import Features from '../components/Features'
import HowItWorks from '../components/HowItWorks'
import Footer from '../components/Footer'

const Home = () => {

  const navigate = useNavigate();

  const navigateToRegister = ()=>{
    navigate('/register')
  }


  return (
    <main className="min-h-screen bg-[#F5F0E7] text-[#202820]">

      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden p-3 sm:p-3">

        <div
          className="relative min-h-[760px] overflow-hidden rounded-[28px] bg-cover bg-center sm:min-h-[850px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1533105079780-92b9be482077?w=2000&q=90')"
          }}
        >

          {/* Background overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5EBDD]/95 via-[#F5EBDD]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E2925]/30 via-transparent to-white/10" />

          <div className="relative z-10 mx-auto flex min-h-[760px] max-w-[1450px] flex-col px-6 sm:min-h-[850px] sm:px-10 lg:px-14">

            {/* NAVBAR */}
            <Navbar />

            {/* HERO CONTENT */}
            <div className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-[1fr_0.9fr]">

              {/* LEFT */}
              <div className="max-w-[600px]">

                <div className="mb-7 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#54745A]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#54745A]">
                    Travel Together · Split Better
                  </span>
                </div>

                <h1 className="font-serif text-5xl font-medium leading-[1.1] tracking-tight text-[#1D2924] sm:text-6xl lg:text-[76px]">
                  Every journey,
                  <br />
                  <span className="italic text-[#607D65]">
                    better shared.
                  </span>
                </h1>

                <p className="mt-7 max-w-[440px] text-sm leading-7 text-[#555A51] sm:text-base">
                  Discover new places, plan unforgettable adventures
                  with your favorite people, and share every expense
                  without the stress.
                </p>

                {/* BUTTONS */}
                <div className="mt-9 flex flex-wrap items-center gap-4">

                  <button
                  onClick={navigateToRegister}
                  className="rounded-full bg-[#172B25] px-7 py-4 text-xs font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#355C49]">
                    Start Planning <span className="ml-2">→</span>
                  </button>

                  <button
                    className="rounded-full border border-[#A8A99B] bg-white/50 px-7 py-4 text-xs font-semibold text-[#333A34] backdrop-blur-sm transition hover:bg-white">
                    Discover More <span className="ml-2">→</span>
                  </button>

                </div>

                {/* MINI FEATURES */}
                <MiniFeatures />
              </div>

              {/* RIGHT FLOATING CARDS */}
              <div className="relative mx-auto w-full max-w-[470px] pb-8 lg:ml-auto">

                {/* Trip Card */}
                <div className="rounded-[24px] border border-white/70 bg-[#F9F5EC]/95 p-5 shadow-2xl shadow-black/15 backdrop-blur-xl sm:p-7">

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#71816D]">
                        Your Next Adventure
                      </p>
                      <h2 className="mt-2 font-serif text-2xl text-[#26352D]">
                        Amalfi Escape
                      </h2>
                      <p className="mt-1 text-[11px] text-[#77786D]">
                        Amalfi Coast, Italy
                      </p>
                    </div>

                    <div className="h-12 w-12 overflow-hidden rounded-full">
                      <img
                        src="https://images.unsplash.com/photo-1533105079780-92b9be482077?w=200"
                        alt="Amalfi Coast"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="my-6 border-t border-[#E4DFD4]" />

                  {/* Itinerary */}
                  <div className="space-y-5">

                    {[
                      ['Day 01', 'Positano Arrival', '✈'],
                      ['Day 02', 'Amalfi Exploration', '⌖'],
                      ['Day 03', 'Coastal Boat Tour', '◇'],
                      ['Day 04', 'Capri Experience', '☼'],
                      ['Day 05', 'Evening Together', '✧']
                    ].map(([day, title, icon]) => (
                      <div key={day} className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <span className="text-[10px] font-medium text-[#87917F]">
                            {day}
                          </span>
                          <span className="text-xs font-semibold text-[#37443A]">
                            {title}
                          </span>
                        </div>
                        <span className="text-sm text-[#71816D]">
                          {icon}
                        </span>
                      </div>
                    ))}

                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#E4DFD4] pt-5">
                    <span className="text-xs font-semibold text-[#52614F]">
                      View full itinerary
                    </span>
                    <span className="text-[#52614F]">→</span>
                  </div>

                </div>

                {/* Preferences */}
                <div className="mt-4 rounded-2xl bg-[#172B25] p-5 text-white shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#B7C6B1]">
                      Your Trip Budget
                    </span>
                    <span className="text-[10px] text-white/50">
                      Group of 4
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-white/50">Total budget</p>
                      <p className="mt-1 text-xl font-semibold">₹48,000</p>
                    </div>

                    <div className="text-right">
                      <p className="text-[10px] text-white/50">Per person</p>
                      <p className="mt-1 text-xl font-semibold text-[#B7D4B4]">
                        ₹12,000
                      </p>
                    </div>
                  </div>
                </div>

                {/* Members */}
                <div className="absolute -bottom-1 -right-3 hidden items-center gap-3 rounded-2xl border border-white/70 bg-white/95 px-5 py-4 shadow-xl sm:flex">
                  <div className="flex -space-x-2">
                    {[12, 32, 47, 68].map((id) => (
                      <img
                        key={id}
                        src={`https://i.pravatar.cc/100?img=${id}`}
                        alt="Trip member"
                        className="h-8 w-8 rounded-full border-2 border-white"
                      />
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#29382E]">
                      Your travel crew
                    </p>
                    <p className="text-[10px] text-[#77786D]">
                      Better together
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Bottom label */}
            <div className="flex items-center justify-between border-t border-black/10 py-5">
              <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#62685D]">
                Designed for shared adventures
              </p>
              <p className="text-[10px] text-[#62685D]">
                Explore · Experience · Share
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURES */}
      <Features />

      {/* HOW IT WORKS */}
      <HowItWorks />

      {/* CTA */}
      <section id="about" className="px-6 py-24 sm:px-10">

        <div className="mx-auto max-w-5xl rounded-[28px] bg-[#172B25] px-7 py-16 text-center text-white sm:px-16">

          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B7D4B4]">
            Your next chapter awaits
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">
            Collect moments.
            <br />
            <span className="italic text-[#B7D4B4]">
              Not calculations.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/60">
            Bring your favorite people together.
            Plan better adventures and make every shared expense simple.
          </p>

          <a
            href="/register"
            className="mt-9 inline-block rounded-full bg-[#F5F0E7] px-8 py-4 text-xs font-bold text-[#172B25] transition hover:bg-[#B7D4B4]"
          >
            Start Your Journey →
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <Footer />

    </main>
  )
}

export default Home
