import React from 'react'

const Header = () => {
  return (
    <div className=' flex justify-between'>

      <h3 className='text-blue-500 mt-12 text-2xl font-bold'>Products</h3>
      <ul className='flex gap-4 justify-end h-24 mt-5 p-6'>
        <li className='text-white hover:underline'>Home</li>
        <li className='text-white hover:underline'>Products</li>
        <li className='text-white hover:underline'>Pricing</li>
         <li className='text-white hover:underline'>Category</li>
        
      </ul>
    </div>
  )
}

export default Header
