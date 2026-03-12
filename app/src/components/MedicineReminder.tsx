import { useState } from "react"

export default function MedicineReminder(){

 const [medicine,setMedicine] = useState("")
 const [time,setTime] = useState("")

 const addReminder = ()=>{
   setTimeout(()=>{
     alert("Time to take " + medicine)
   },5000)
 }

 return(
   <div>

   <h2>Medicine Reminder</h2>

   <input
   placeholder="Medicine Name"
   onChange={(e)=>setMedicine(e.target.value)}
   />

   <input
   type="time"
   onChange={(e)=>setTime(e.target.value)}
   />

   <button onClick={addReminder}>Set Reminder</button>

   </div>
 )
}