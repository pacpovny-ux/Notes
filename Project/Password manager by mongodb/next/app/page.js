
"use client"
import React, { lazy } from 'react'
import { useEffect, useState, useRef } from 'react'
import Navbar from './components/Navbars'
import Footer from './components/footer'
import { defineElement } from "@lordicon/element";
import { uuidv7 } from "uuidv7";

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
  const [boold, setboold] = useState(false)
  const getPasswords = async () => {
    let req = await fetch("http://localhost:3001/")
    let passwords = await req.json()
    setdata(passwords)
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
    const result = uuidv7();
    if (url.trim() === "" || username.trim() === "" || password.trim() === "") {
      alert("Please fill in all fields")
      return
    }
    const updatedItem = {
      id: result,
      Url: url,
      Username: username,
      Passward: password,
    }

    let updatedData
    if (editIndex !== null) {
      await fetch("http://localhost:3001/", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id: data[editIndex].id })
      })
      updatedData = data.map((item, idx) =>
        idx === editIndex ? updatedItem : item
      )
      setEditIndex(null)
    } else {
      updatedData = [...data, updatedItem]
    }
    await fetch("http://localhost:3001/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(updatedItem) })
    console.log(editIndex)
    setdata(updatedData)
    seturl("")
    setusername("")
    setpassword("")
    setedits("Save")

  }

  const edit = async (id) => {
    seturl(data[id].Url)
    setusername(data[id].Username)
    setpassword(data[id].Passward)
    setedits("Update")
    setEditIndex(id)
  }

  const deletes = async (i) => {
    const news = data.filter((item, index) => index !== i)
    setdata(news)
    const response = await fetch("http://localhost:3001/", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ id: data[i].id })
    })


  }

  const view = () => {
    setbools(!bools)
  }
  const viewb = () => {
    setboold(!boold)
  }
  const copy = async(text) => {
    await navigator.clipboard.writeText(text)
    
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

      <div className='flex flex-5 flex-col w-full h-full  bg-emerald-100'>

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

          <div className="main max-w-7xl px-4 flex flex-col gap-1">

            <div className="cont h-8 w-full font-bold text-[11px] sm:text-2xl">
              Your Passwards
            </div>

            <div
              className="cont1 w-full flex flex-col text-[11px] sm:text-[20px]"
              style={{ display: BOOl ? "block" : "none" }}
            >
              No passwards to show
            </div>
            <table className='table-fixed w-full border-2 bg-green-700'>
              <thead className='sticky top-0'>
                <tr>
                  <th className='w-2/7'>Site</th>
                  <th className='w-2/7'>Username</th>
                  <th className='w-2/7'>Password</th>
                  <th className='w-1/7'>Action</th>

                </tr>
              </thead>
            </table>

          </div>
        </div>

        <div className="second flex w-full h-64 bg-emerald-100 flex-col justify-start items-center">

          <div className='w-full max-w-7xl h-full px-4'>

            <div className='overflow-y-auto w-full h-full'>

              {data.map((item, index, id) => (

                <table key={index} className="w-full bg-green-200">
                  <tbody>
                    <tr className='flex '>
                      <td className='border-2 items-center flex justify-between p-2 w-2/7 break-all'><span>{item.Url}</span><span><button onClick={()=>copy(item.Url)} className='cursor-pointer'><lord-icon
                        src="/copy.json"
                        trigger="hover"
                        style={{ width: "27px", height: "27px" }}
                      /></button></span></td>
                      <td className='border-2 flex items-center justify-between p-2 w-2/7 break-all' ><span>{item.Username}</span><span><button onClick={()=>copy(item.Username)} className='cursor-pointer'><lord-icon
                        src="/copy.json"
                        trigger="hover"
                        style={{ width: "27px", height: "27px" }}
                      /></button></span></td>
                      <td className='border-2 items-center flex justify-between p-2 w-2/7 break-all' ><span>{"*".repeat(item.Passward.length)}</span><span><button onClick={()=>copy(item.Passward)} className='cursor-pointer'><lord-icon
                        src="/copy.json"
                        trigger="hover"
                        style={{ width: "27px", height: "27px" }}
                      /></button></span></td>
                      <td className='border-2 w-1/7 flex justify-center items-center '>
                        <span className='flex justify-center items-center gap-0.5 h-12 w-fit '>
                          <button
                            className='cursor-pointer'
                            onClick={() => edit(index)}
                          >
                            <lord-icon
                              src="/edit.json"
                              trigger="hover"
                              style={{ width: "25px", height: "25px" }}
                            />
                          </button>

                          <button
                            className='cursor-pointer'
                            onClick={() => deletes(index)}
                          >
                            <lord-icon
                              src="/delete.json"
                              trigger="hover"
                              style={{ width: "25px", height: "25px" }}
                            />
                          </button>

                        </span></td>

                    </tr>
                  </tbody>
                </table>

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
