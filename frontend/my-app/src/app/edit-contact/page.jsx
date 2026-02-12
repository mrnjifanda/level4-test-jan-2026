import React from 'react'

export  default function page() {
  return (
  <main className='px-100 flex h-screen items-center'>
    <div className='w-full'>
        <h1 className="font-medium text-4xl text-center">Add Contact</h1>
        <form className='w-full flex flex-col gap-5 py-10'>
            <input type='text' placeholder='Full name' required className='border py-1 px-3 rounded-md'/>
            <div className='flex gap-3 w-full'>
                <input type='' placeholder='Phone' required className='border w-full py-1 px-3 rounded-md'/>
                <input type='email' placeholder='Email' required className='border w-full py-1 px-3 rounded-md'/>
            </div>
            <input placeholder='Added by' required className='border py-1 px-3 rounded-md'/>
            <div className='flex justify-end'>
                <button className="px-4 py-1 border rounded-md flex justify-self-end w-fit">Save</button>
            </div>
        </form>
    </div>
  </main>
  )
}
