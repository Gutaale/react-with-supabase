import React, { useState } from 'react'
import { Link } from 'react-router'
import { FaUser } from "react-icons/fa";
import { CiMenuBurger } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";



const Header = () => {
  const [isLoggedIn, setIsLoggedIn]=useState(false)
  const [isDropdownOpen, setIsDropdownOpen]=useState(false)
  const [isMenuOpen, setIsMenuOpen]=useState(false)

  const handleDropDownState=()=>{
    setIsDropdownOpen(!isDropdownOpen)
  }
  const avater_user=null
  // "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"
  return (
    <header className='bg-white shadow-sm'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between h-16'>
          {/* left  */}
          <div className='flex'>
            <div className='flex-shrink-0 flex items-center'>
            <Link to="/" className="text-2xl font-bold text-orange-600">Blogify</Link>
            </div>
            <nav className='hidden sm:ml-6 sm:flex sm:space-x-8'>
              <Link to='/' className='inline-flex  items-center text-sm font-medium border-b-2 border-orange-600 px-1 pt-1 text-gray-900'>Home</Link>
              <Link to='articles' 
              className='inline-flex items-center  text-sm font-medium border-b-2 border-transparent px-1 pt-1 text-gray-900'>Articles</Link>
              <Link to='write' 
              className='inline-flex items-center  text-sm font-medium border-b-2 border-transparent px-1 pt-1 text-gray-900'>Write articles</Link>
              <Link to='my articles' 
              className='inline-flex items-center  text-sm font-medium border-b-2 border-transparent px-1 pt-1 text-gray-900'>My articles</Link>
            </nav>
          </div>
          {/* right */}
          <div className='flex items-center space-x-4'>
            {/* profile */}
            {
              isLoggedIn ? (
                <>
                
                <div className='text-sm text-gray-700'>
                  <span>Hello, Guutaale</span>
                </div>
                <div className='relative'>
                  <button onClick={handleDropDownState} onMouseEnter={handleDropDownState} className='flex items-center justify-center h-8 w-8 rounded-full bg-gray-200
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-600'>
                    {avater_user? <img className='h-8 w-8 rounded-full' src={avater_user} />: <FaUser className='text-orange-600'/> }

                  </button>
                  {
                    isDropdownOpen && (
                   <div onMouseLeave={handleDropDownState} className='absolute right-0 w-48 rounded-md mt-4 shadow-lg z-10'>
                    <div className='absolute h-3 w-full top-[12px]'></div>
                    <Link className='block text-sm px-4 py-2 text-gray-700 hover:bg-gray-100'>Your profile</Link>
                    <Link className='block text-sm px-4 py-2 text-gray-700 hover:bg-gray-100'>Manage your articles</Link>
                    <Link className='block text-sm px-4 py-2 text-gray-700 hover:bg-gray-100'>Signout</Link>
                  </div>

                    )

                  }
                </div>
                </>
                ):(
              <div className='flex items-center space-x-4'>
                <Link to={'signin'} 
                className='inline-flex justify-center items-center px-4 py-2 border border-transparent
                text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500'>
                  sign in
                </Link>
                <Link to={'signup'} 
                className='inline-flex justify-center items-center px-4 py-2 border border-transparent
                text-sm font-medium rounded-md text-orange-600 bg-white hover:bg-orange-50 
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500'>
                  sign up
                </Link>
            </div>
            )
            }
            
            
          </div>
          {/* Hamburger */}
          <div className='-mr-2 flex items-center sm:hidden'>
            <button
            onClick={()=>setIsMenuOpen(!isMenuOpen)}
            className='inline-flex justify-center items-center p-2 rounded-md text-gray-400'>
              {
                isMenuOpen ?
                <IoMdClose className='block w-6 h-6 focus:ring-2  focus:ring-offset-2 focus:ring-orange-600 ' />:
                <CiMenuBurger className='block w-6 h-6 focus:ring-2 focus:ring-offset-2 focus:ring-orange-600 ' /> 
              }
            </button>

          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      { isMenuOpen && (
          <div className='sm:hidden'>
          <div className='pt-2 pb-3 space-y-1 '>
                <Link to={'/'}
                className='block pl-3 pr-4 py-2 border-l-4 border-orange-500 text-base font-medium text-gray-700 bg-gray-50 '>Home</Link>
                <Link to={'articles'}
                className='block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-700 bg-gray-50 '>Articles</Link>

                {/* if is logged in */}
          {
            isLoggedIn && (
              <>
              <Link to='write' 
              className='block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'>Write articles</Link>
              <Link to='my articles' 
              className='block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'>My articles</Link>
              <Link to='profile' 
              className='block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'>Profile</Link>
              <button 
              // onClick={Logout} 
              className='block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'>Sign out</button>
              </>
            )
          }


          {/* if is not logged in */}
          {
            !isLoggedIn &&(
              <>
              <Link to='signin' 
              className='block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'>Sign In</Link>

              <Link to='signup' 
              className='block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'>Sign Up</Link>


              </>
            )
          }
          </div>
          
        </div>
      )}

    </header>
  )
}

export default Header