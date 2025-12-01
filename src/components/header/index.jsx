import React from 'react'
import { Link } from 'react-router-dom'
import { IoBookmarksSharp } from "react-icons/io5";


const Header = () => {
  return (
    <header className='mb-10 flex justify-between'>
      <Link to="/">
     <img src="/netflix3.jpeg" alt="netflix" className='max-w-[150px]' />
      </Link>
      <Link to={"/watch-list"} className='flex gap-2 items-center hover:text-gray-300 transition
      '>
      <IoBookmarksSharp />
      İzleme Listesi
      </Link>
    </header>
  )
};

export default Header;
