"use client"
import React from 'react'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbars'
import Footer from './components/footer'
import { defineElement } from "@lordicon/element";


const App = () => {
  useEffect(() => {
    defineElement();
  }, [])
  const [url, seturl] = useState("")
  const [username, setusername] = useState("")
  const [password, setpassword] = useState("")
  const [data, setdata] = useState([])
  const urlf = (e) => {
    seturl(e.target.value)


  }
  const usernamef = (e) => {
    setusername(e.target.value)


  }
  const passwardf = (e) => {
    setpassword(e.target.value)
  }
  const save = () => {
    setdata([...data, {
      Url: url,
      Username: username,
      Passward: password
    }])
  }



  return (
    <div className='min-h-screen w-screen flex flex-col justify-center items-center'>
      <Navbar />
      <div className='h-16 w-full bg-emerald-100 flex flex-col justify-center items-center'>
        <h3 className='text-3xl'>
          <span className='text-emerald-600 font-bold'>&lt;</span>
          <span className='text-black font-bold'>Pass</span>
          <span className='text-emerald-600 font-bold'>OP/&gt;</span>
        </h3>
        <h3>Your Complete Passward Solution</h3>
      </div>
      <div className='flex flex-col grow w-screen'>
        <div className="first bg-emerald-100 grow gap-6 w-screen flex flex-col justify-center items-center">
          <div className='min-w-8/12 border-2 rounded-2xl flex justify-center border-green-400'>
            <input type="text" placeholder='Enter the URL' className='w-[97%] outline-none' onChange={urlf} />
          </div>
          <div className='flex w-screen gap-2 justify-center'>
            <div className='w-6/12 border-2  rounded-2xl flex justify-center border-green-400'>
              <input type="text" placeholder='Enter the username' className='w-[97%] outline-none' onChange={usernamef} />
            </div>
            <div className='border-2 border-green-400 w-2/12 rounded-2xl flex justify-center ' onChange={passwardf}>
              <input type="text" placeholder='Enter Passward' className='w-[80%] outline-none ' />
              <button><img src="/eye.svg" className="w-6 h-6" /></button>
            </div>
          </div>
          <button className="cursor-pointer savebtn flex bg-green-500 justify-center items-center border-2 h-10 w-24 rounded-2xl" onClick={save}>
            <lord-icon
              src="/add.json"
              trigger="hover"
              style={{ width: "39px", height: "39px" }}
            />
            <span>Save</span>
          </button>
          <div className="main w-screen px-36 flex flex-col gap-1 ">
            <div className="cont h-8 font-bold text-2xl">Your Passwards</div>
            <div className="cont1 h-full flex flex-col">No passwards to show
            </div>
          </div>
        </div>
        <div className="second flex w-screen bg-emerald-100 flex-5 flex-col justify-top items-center">
          <div className='w-5/6 '>
            <div className="show bg-green-700 flex px-2 gap-14 ">
              <div className='flex flex-7 justify-center items-center'>
                <h1 className='font-bold text-white'>Site</h1>
              </div>
              <h1 className='font-bold text-white flex-1'>Username</h1>
              <h1 className='font-bold text-white flex-1'>Passward</h1>
              <h1 className='font-bold text-white flex-1'>Action</h1>
            </div>
            <div className='overflow-y-scroll h-72'>{data.map((item, index) => (
              <div key={index} className="show2 bg-green-300 flex px-2 gap-14">
                <div className='flex flex-7 justify-center items-center'>
                  <h1 className='font-bold text-white'>{item.Url}</h1>
                </div>
                <h1 className='font-bold text-white flex-1'>{item.Username}</h1>
                <h1 className='font-bold text-white flex-1'>{item.Passward}</h1>
                <h1 className='font-bold text-white flex-1'>Action</h1>
              </div>

            ))}
            </div>

          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default App
