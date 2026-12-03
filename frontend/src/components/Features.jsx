import React from 'react'

const Features = () => {

    const features = [
    {
      number: '01',
      title: 'Plan Together',
      description: 'Create trips, invite your friends and organize every adventure.'
    },
    {
      number: '02',
      title: 'Track Expenses',
      description: 'Keep every shared expense organized and transparent.'
    },
    {
      number: '03',
      title: 'Split Fairly',
      description: 'Calculate balances and settle payments without confusion.'
    }
  ]


  return (
    <section id="features" className="px-6 py-24 sm:px-10 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#71816D]">
                The Trip Split Experience
              </p>
              <h2 className="mt-5 font-serif text-4xl leading-tight text-[#23352A] sm:text-5xl">
                More than a trip.
                <br />
                <span className="italic text-[#71816D]">
                  A shared experience.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#77786D]">
              Good trips are about the people and the memories.
              We make the planning and money part simpler,
              so you can focus on enjoying the journey.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">

            {features.map((feature) => (
              <div
                key={feature.number}
                className="group rounded-[22px] border border-[#E5DFD3] bg-[#FAF8F2] p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <span className="text-xs font-semibold text-[#87917F]">
                  {feature.number}
                </span>

                <h3 className="mt-6 font-serif text-2xl text-[#26352D]">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#77786D]">
                  {feature.description}
                </p>

                <div className="mt-4 text-lg text-[#71816D] transition group-hover:translate-x-2">
                  →
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>
  )
}

export default Features
