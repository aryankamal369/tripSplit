import React from 'react'

const MiniFeatures = () => {

    const miniFeatures = [
        {
            icon: '✧',
            title: 'Plan Together',
            description: 'Shared adventures'
        },
        {
            icon: '◇',
            title: 'Track Expenses',
            description: 'Clear spending'
        },
        {
            icon: '◎',
            title: 'Split Fairly',
            description: 'Easy settlement'
        },

    ]


  return (
    <div className="mt-14 grid max-w-[470px] grid-cols-3 gap-4 border-t border-black/15 pt-7">

        {miniFeatures.map((features, idx)=>(
            <div key={idx} className='bg-[#F5EBDD]/70 shadow-sm flex flex-col items-start p-2 rounded-xl'>
                <div className="text-xl text-[#54745A]">{features.icon}</div>
                <h3 className="mt-1 text-sm text-[#2e3d30] font-serif font-semibold">{features.title}</h3>
                <p className="mt-1 text-[12px] text-[#77776E]">
                    {features.description}
                </p>
            </div>
        ))}

    </div>
  )
}

export default MiniFeatures
