import React from 'react'
import { counterItems } from '../constants/index'
import CountUp from 'react-countup'

// full class names so Tailwind can detect them
const cardColors = ['bg-sky', 'bg-aqua', 'bg-peach']

const AnimatedCounter = () => {
  return (
    <div id="counter" className='padding-x-lg xl:mt-0 mt-10'>
        <div className="mx-auto grid-4-cols">
            {counterItems.map((item,index)=>(
                <div key={index} className={`${cardColors[index % cardColors.length]} rounded-lg p-10 flex flex-col justify-center`}>
                    <div className="counter-number text-white text-5xl font-bold mb-2">
                        <CountUp suffix={item.suffix} end={item.value} />
                    </div>
                    <div className="text-white-50 text-lg">{item.label}</div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default AnimatedCounter