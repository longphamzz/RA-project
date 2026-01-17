import React from 'react'

const Header = () => {
  return (
    <div className='flex items-center justify-between mx-80 bg-gray h-15'>
      <div className=''>
        <a href='#'>Logo</a>
        <button className='ml-5'>💡</button>
        <input className='h-10 ml-5 rounded-[25px] w-120 bg-neutral-500' type="text" placeholder='    Search' />
      </div>

      <div>
        <button>Register</button>
        <button>Login</button>
      </div>
    </div>
  )
}

export default Header
