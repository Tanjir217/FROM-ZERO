import React from 'react'
import Navbar from '../components/NavBar'

export const Hero = () => {
  return (
    <div className='overflow-hidden relative min-h-screen p-8'>
        <div 
        className='h-[650px] w-[650px] border rounded-full z-100 bg-circle -top-40 -right-40 absolute bg-violet-600/15'>
        </div>
        <div
        className='h-[350px] w-[350px] border rounded-full z-10 bottom-0 -right-20 absolute bg-violet-500/10'>

        </div>
        <div className='Main mt-4 flex'>
            <div>
                <div className='border rounded-4xl border-[#51427E] flex p-2 w-80 items-center'>
                    <div className='h-3 w-3 border-none rounded-4xl bg-[#6BE7E3] ml-4'>
                    </div>
                    <div>
                        <p className='text-[#6BE7E3] ml-4 hover:underline'>THE NEXT ERA OF WORK</p>
                    </div>
                </div>
                <div>
                    <div>
                        <h1 className='font-bold text-6xl text-[#F5F7FF]'>Your next era starts here</h1>
                    </div>
                    <div>
                        <p className='text-gray-600'>Meet the calmer, smarter workspace that turns scattered thoughts into meaningful momentum. One place for your ideas, plans, and next big thing.</p>
                    </div>
                </div>
            </div>
            <div>
                
            </div>

        </div>
    </div>
  )
}
