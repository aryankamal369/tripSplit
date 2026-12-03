import React from 'react'

const HowItWorks = () => {
  return (
    <section
        id="how-it-works"
        className="bg-[#EAE5D9] px-6 py-24 sm:px-10 lg:px-20"
      >

        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#71816D]">
              A Simpler Way
            </p>

            <h2 className="mt-5 font-serif text-4xl text-[#23352A] sm:text-5xl">
              Three steps. One great journey.
            </h2>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">

            {[
              ['01', 'Create your trip', 'Set your destination, dates and invite your favorite people.'],
              ['02', 'Share your expenses', 'Add expenses and choose equal or custom splits.'],
              ['03', 'Settle with ease', 'See who owes whom and simplify your final payments.']
            ].map(([number, title, description]) => (
              <div key={number} className="border-t border-[#BFC5B7] pt-7">
                <span className="font-serif text-4xl italic text-[#71816D]">
                  {number}
                </span>
                <h3 className="mt-5 font-serif text-2xl text-[#26352D]">
                  {title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-7 text-[#77786D]">
                  {description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>
  )
}

export default HowItWorks
