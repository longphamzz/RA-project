import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-[#4b4b4b] h-13 flex justify-center items-center'>
      <ul className='flex flex-row gap-10 mx-40 cursor-pointer' >
        <li><a href="">Trang Chủ</a></li>
        <li>Thể Loại</li>
        <li>Xếp Hạng</li>
        <li>Theo Dõi</li>
        <li>Lịch Sử</li>
      </ul>
    </div>
  )
}

export default Navbar
