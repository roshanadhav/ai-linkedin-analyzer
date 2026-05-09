import { useState } from "react"
import axios from 'axios'
function App() {

  const [url , SetUrl] = useState("") ; 
  function handelClick(){
    const res = axios.get("http://localhost:8080/process" , {data : url}) ; 
    console.log(res) ;
    console.log(url) ; 
  }
  return (
    <div >
     <input type="text" placeholder="Enter URL" onChange={(e)=>{
      SetUrl(e.target.value) ; 
     }} />
     <button onClick={handelClick}>Enter</button>
    </div>
  )
}

export default App
