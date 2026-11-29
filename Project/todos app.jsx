import { useState, useEffect, useRef } from 'react'
import './App.css'
function App() {
  const [data, setdata] = useState("")
  const [secdata, setsecdata] = useState([])
  const [edits, setedits] = useState("ADD")
  const [first, setfirst] = useState(false)
  const k = (e) => {
    setdata(e.target.value)
  }
  
  const h = (e) => {

    if ((data.trim() === "")||secdata.text ===data){}   
    
    
      setsecdata([...secdata, {text:data,
        data:false

      }])
      setdata("")
      setedits("ADD")
      console.log(secdata.text)
    


  }
  const a = (e) => {
    const up = secdata.filter((item, i) => i !== e)
    setsecdata(up)
  }
  const edit = (e) => {
    setdata(secdata[e].text)
    setedits("UPDATE")

  }
  const p = (index) => {
    const updated = secdata.map((item, i) =>
    i === index
      ? {...item, data: !item.data }
      : item
  )

  setsecdata(updated)
    
  }

  return (
    <>
      <div className="h-screen bg-cyan-500  flex justify-center">
        <div className="main overflow-auto h-auto m-4 bg-white w-6/12 shadow-2xl shadow-gray-800 rounded-2xl flex flex-col items-center gap-5">
          <h6 className='text-3xl font-bold font-sans m-2'>Todos App</h6>
          <div className="cont flex gap-5 px-5 max-h-11 w-full">
            <input type="text" name="todo" value={data} className='flex-1 p-2 border outline-none box-border' onChange={k} />
            <button className='bg-blue-800 text-black w-24 box-border cursor-pointer' type="button" onClick={h}>{edits}</button>
          </div>
          <div className="info flex-col h-12 p-2 w-full justify-center items-start">
            <h6 className='font-bold'>Task Lists</h6>
            {secdata.map((e, index, item) => (
              <div key={index} className='h-9 w-full text-[16px] m-2 flex justify-around items-center'>
                <input type="checkbox" name="done" className='h-5 w-5 border' onClick={() =>p(index)} />
                <h6 className=' border h-9 w-9/12' style={{ textDecoration: e.data ? "line-through" : "none" }}>{secdata[index].text}</h6>
                <button className='border bg-blue-600 text-white p-2 cursor-pointer' onClick={() => edit(index)}>Edit</button>
                <button className='border bg-blue-600 text-white p-2 cursor-pointer' onClick={() => a(index)}>Delete</button>

              </div>
            ))}

          </div>
        </div>
      </div>
    </>

  )
}

export default App