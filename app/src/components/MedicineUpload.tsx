import { useState } from "react"

export default function MedicineUpload(){

 const [image,setImage] = useState(null)

 const handleUpload = (e:any)=>{
   setImage(URL.createObjectURL(e.target.files[0]))
 }

 return(
   <div>
   <h2>Upload Medicine Image</h2>

   <input type="file" onChange={handleUpload}/>

   {image && <img src={image} width="200"/>}

   </div>
 )
}