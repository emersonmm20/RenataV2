
// import "bootstrap/dist/css/bootstrap.css"

import { useState } from "react"

// import "bootstrap/dist/js/bootstrap.js"
function App() {
  const [stateServer,setStateServer] = useState("")
  async function  sendEvent (){
    try{
      await fetch("http://localhost:3001/",).then(res => res.text())
      .then(res=> setStateServer({"text":res,"error":false}))
    }
    catch(error){
      setStateServer({"text":"Error triying to fetch","error":true})
      console.log(error)
    }
    finally{
      setTimeout(()=>setStateServer(""), 5000)
    }
    
  }

  return (
    <>
    <h1>Hi, i'm Renata!</h1>
    <h2 style={{color : stateServer.error ? "red": "green"}}>{stateServer.text}</h2>
    <button onClick={()=>sendEvent()}>test server</button>
    </>
  )
}

export default App
