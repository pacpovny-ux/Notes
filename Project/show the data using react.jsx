import { useState ,useEffect,useRef} from 'react'
import './App.css'
const Navbar =() => {
  return (
    <>
    <div className="h-[10vh] w-full bg-blue-500 flex justify-left items-center p-1 text-white font-bold text-[20px]">
      <li class ="flex gap-5">
        <ul>
          Home
        </ul>
        <ul>
          Tutorial
        </ul>
        <ul>
          Course
        </ul>
        <ul>
          Blog
        </ul>
        <ul>
          Notes
        </ul>
        <ul>
          Contact
        </ul>
      </li>
    </div>
    </>

  )

}

function App() {
  const [datas, setdata] = useState({})
  useEffect(() => {
    async function fetchdata () {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    const response = await fetch(url)
    const data = await response.json()
    console.log(data)
    setdata(data)
    
  }
  fetchdata()
    
  
    
  }, [])

  return (
    <>
    <Navbar />
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        <h2>All Posts ({datas.length})</h2>

        {/* 2. Loop through the array using .map() */}
        {datas.map((post) => (
          <div
            key={post.id} // Always provide a unique key
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '15px',
              marginBottom: '15px',
              backgroundColor: '#f9f9f9',
            }}
          >
            <h3 style={{ textTransform: 'capitalize', color: '#333' }}>
              {post.id}. {post.title}
            </h3>
            <p style={{ color: '#555' }}>{post.body}</p>
          </div>
        ))}
      </div>

    

    </>
    
  )
}

export default App
