import { useState } from "react"

export default function LiveChat(){

 const [messages,setMessages] = useState([])
 const [input,setInput] = useState("")

 const sendMessage = ()=>{
   setMessages([...messages,input])
   setInput("")
 }

 return(
   <div>

   <h3>Health Support Chat</h3>

   {messages.map((m,i)=>(
     <p key={i}>{m}</p>
   ))}

   <input
   value={input}
   onChange={(e)=>setInput(e.target.value)}
   />

   <button onClick={sendMessage}>Send</button>

   </div>
 )
}