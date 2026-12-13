
"use client"
import React, { lazy } from 'react'
import { useEffect, useState, useRef } from 'react'
import Navbar from './components/Navbars'
import Footer from './components/footer'
import { defineElement } from "@lordicon/element";
import { uuidv7 } from "uuidv7";

const result = uuidv7();

const App = () => {
  const ref = useRef()
  useEffect(() => {
    defineElement();
  }, [])

  const [url, seturl] = useState("")
  const [username, setusername] = useState("")
  const [password, setpassword] = useState("")
  const [BOOl, setBOOl] = useState(false)
  const [data, setdata] = useState([])
  const [edits, setedits] = useState("Save")
  const [bools, setbools] = useState(true)
  const [editIndex, setEditIndex] = useState(null)
  const getPasswords = async () => {
    let req = await fetch("http://localhost:3001/")
    let passwords = await req.json()
    setdata(passwords)
    console.log()
  }


  useEffect(() => {
    getPasswords()
  }, [])

  useEffect(() => {
    if (data.length === 0) {
      setBOOl(true)
    } else {
      setBOOl(false)
    }
  }, [data])

  const urlf = (e) => {
    seturl(e.target.value)
  }

  const usernamef = (e) => {
    setusername(e.target.value)
  }

  const passwardf = (e) => {
    setpassword(e.target.value)
  }

  const save = async () => {
    if (url.trim() === "" || username.trim() === "" || password.trim() === "") {
      alert("Please fill in all fields")
      return
    }

    const updatedItem = {
      Url: url,
      Username: username,
      Passward: password,
      show: "*".repeat(password.length),
    }

    let updatedData
    if (editIndex !== null) {
      updatedData = data.map((item, idx) =>
        idx === editIndex ? updatedItem : item
      )
      setEditIndex(null)
    } else {
      updatedData = [...data, updatedItem]
    }

    await fetch("http://localhost:3001/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({...updatedData,id:result}) })
    setdata(updatedData)
    console.log(updatedData)

    seturl("")
    setusername("")
    setpassword("")
    setedits("Save")
  }

  const edit = (id) => {
    seturl(data[id].Url)
    setusername(data[id].Username)
    setpassword(data[id].Passward)
    setedits("Update")
    setEditIndex(id)
  }

  const deletes = async (index) => {
    const news = data.filter((item, index) => index !== index)
    setdata(news)

    const response = await fetch("http://localhost:3001/", {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({id:data.id})
    })
    
}

  const view = () => {
    setbools(!bools)

  }



  return (
    <div className='h-full w-full flex flex-col'>

      <Navbar />

      <div className='h-auto bg-emerald-100 flex flex-col justify-center items-center'>
        <h3 className='text-3xl'>
          <span className='text-emerald-600 font-bold'>&lt;</span>
          <span className='text-black font-bold'>Pass</span>
          <span className='text-emerald-600 font-bold'>OP/&gt;</span>
        </h3>
        <h3>Your Complete Passward Solution</h3>
      </div>

      <div className='flex flex-5 flex-col w-full h-full bg-emerald-100'>

        <div className="first w-full gap-6 flex flex-col justify-center items-center">

          <div className='w-[90%] sm:w-8/12 max-w-3xl rounded-2xl border-2 flex justify-center border-green-400'>
            <input
              type="text"
              value={url}
              placeholder='Enter the URL'
              className='w-[97%] outline-none'
              onChange={urlf}
            />
          </div>

          <div className='flex w-[90%] sm:w-8/12 max-w-3xl gap-2 justify-center'>

            <div className='w-4/12 border-2 rounded-2xl sm:flex justify-center border-green-400'>
              <input
                type="text"
                value={username}
                placeholder='Enter the username'
                className='w-[97%] outline-none'
                onChange={usernamef}
              />
            </div>

            <div className='border-2 border-green-400 w-4/12 rounded-2xl flex justify-center items-center relative'>
              <input
                type={bools ? "text" : "password"}
                // ref={ref}
                value={password}
                placeholder='Enter Passward'
                className='w-[80%] outline-none'
                onChange={passwardf}
              />

              <button
                className='cursor-pointer flex justify-center items-center'
                onClick={view}
              >
                <h1
                  style={{ display: bools ? "none" : "block" }}
                  className='absolute w-6 h-6 text-2xl font-bold bottom-[5.5px]'
                >
                  /
                </h1>
                <img src="/eye.svg" className="w-6 h-6" />
              </button>
            </div>

          </div>

          <button
            className="cursor-pointer savebtn flex bg-green-500 justify-center items-center border-2 h-10 w-24 rounded-2xl"
            onClick={save}
          >
            <lord-icon
              src="/add.json"
              trigger="hover"
              style={{ width: "39px", height: "39px" }}
            />
            <span>{edits}</span>
          </button>

          <div className="main w-full max-w-6xl px-4 sm:px-8 flex flex-col gap-1">

            <div className="cont h-8 w-full font-bold text-[11px] sm:text-2xl">
              Your Passwards
            </div>

            <div
              className="cont1 w-full flex flex-col text-[11px] sm:text-[20px]"
              style={{ display: BOOl ? "block" : "none" }}
            >
              No passwards to show
            </div>

          </div>
        </div>

        <div className="second flex w-full bg-emerald-100 flex-col justify-start items-center">

          <div className='w-full max-w-6xl px-4'>

            <div className="show bg-green-700 flex justify-center gap-11 px-2 sm:gap-14">

              <div className='flex sm:flex-7 justify-center items-center'>
                <h1 className='font-bold text-white sm:text-[17px] text-[11px]'>
                  Site
                </h1>
              </div>

              <h1 className='font-bold text-white sm:text-[17px] text-[11px] sm:flex-1'>
                Username
              </h1>

              <h1 className='font-bold text-white sm:text-[17px] text-[11px] sm:flex-1'>
                Passward
              </h1>

              <h1 className='font-bold text-white sm:text-[17px] text-[11px] sm:flex-1'>
                Action
              </h1>

            </div>

            <div className='overflow-y-auto h-60'>

              {data.map((item, id,index) => (

                <div
                  key={id}
                  className="show2 bg-green-300 flex px-2 justify-center gap-11 sm:gap-14 border-2 border-green-500"
                >
                  <div className='flex sm:flex-7 justify-center items-center'>
                    <h1 className='text-black text-[20px]'>
                      {item.Url}
                    </h1>
                  </div>

                  <h1 className='text-black sm:flex-1 text-[20px]'>
                    {item.Username}
                  </h1>

                  <h1 className='text-black sm:flex-1 text-[20px]'>
                    {item.show}
                  </h1>

                  <h1 className='text-black sm:flex-1 text-[20px]'>

                    <span className='flex gap-2 h-12 w-15'>

                      <button
                        className='cursor-pointer'
                        onClick={() => edit(id)}
                      >
                        <lord-icon
                          src="/edit.json"
                          trigger="hover"
                          style={{ width: "27px", height: "27px" }}
                        />
                      </button>

                      <button
                        className='cursor-pointer'
                        onClick={() => deletes(index)}
                      >
                        <lord-icon
                          src="/delete.json"
                          trigger="hover"
                          style={{ width: "27px", height: "27px" }}
                        />
                      </button>

                    </span>

                  </h1>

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
