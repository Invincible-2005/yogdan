import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <div className='bg-[#05022d] text-white flex justify-center items-center px-4 h-8'>
      <p className='text-center'> Copyright &copy; {currentYear} Yogdan- All rights reserved! </p>
    </div>
  )
}

export default Footer
