import React from 'react'
import Navbar from './components/Navbars'
import Logo from './components/logo'
import Footer from './components/footer'

const App = () => {
  
  
  return (
    <div className='min-h-screen w-screen flex flex-col '>
      <Navbar/>
      <div className='flex flex-col grow w-screen'>
        <div className="first bg-emerald-100 grow gap-7 w-screen flex flex-col justify-center items-center">
          <div className='min-w-8/12 border-2 outline-none rounded-2xl flex justify-center'>
          <input type="text" placeholder='Enter the URL' className='w-[97%] outline-none'/>
          </div>
          <div className='flex w-screen gap-2 justify-center'>
            <div className='w-6/12 border-2 outline-none rounded-2xl flex justify-center'>
            <input type="text" placeholder='Enter the username' className='w-[97%] outline-none' />
            </div>
            <div className=' border-2 w-2/12 outline-none rounded-2xl flex justify-center'>
            <input type="text" placeholder='Enter Passward' className='w-[90%] outline-none' />
            </div>
          </div>
          <div className="savebtn flex justify-center border-2 h-10 w-24 rounded-2xl">
            <img src="\wired-lineal-120-folder-hover-adding-files.gif" className='h-auto w-auto' />
            <span>Save</span>

          </div>
        </div>
        <div className="second grow w-full bg-emerald-100"></div>
      </div>
      <Footer/>
    </div>
  )
}

export default App
