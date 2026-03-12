import { useState } from 'react'
import { toast } from 'sonner'

const services = [
{
id: 1,
title: 'Emergency SOS',
description: 'Instantly alert nearby volunteers for urgent assistance.',
image: '/service-emergency.jpg',
},
{
id: 2,
title: 'Medicine Delivery',
description: 'Get your medications delivered quickly by trusted volunteers.',
image: '/service-medicine.jpg',
},
{
id: 3,
title: 'Daily Assistance',
description: 'Receive help with daily tasks like grocery shopping and errands.',
image: '/service-assistance.jpg',
},
{
id: 4,
title: 'Doctor Consultation',
description: 'Video call with doctors for medical advice and check-ups.',
image: '/service-doctor.jpg',
},
{
id: 5,
title: 'Live Location Tracking',
description: 'Track live volunteer location as help moves towards you.',
image: '/service-tracking.jpg',
},
{
id: 6,
title: 'Health Tips & Alerts',
description: 'Receive health tips, medication reminders, and safety alerts.',
image: '/service-healthtips.jpg',
}
]

export default function Services(){

const [loadingId,setLoadingId] = useState<number | null>(null)
const [medicineImage,setMedicineImage] = useState<string | null>(null)
const [medicineName,setMedicineName] = useState("")
const [reminderTime,setReminderTime] = useState("")
const [appointmentName,setAppointmentName] = useState("")
const [doctorType,setDoctorType] = useState("")
const [appointmentDate,setAppointmentDate] = useState("")

const handleLearnMore = (id:number,title:string)=>{
setLoadingId(id)
setTimeout(()=>{
toast.info(title + " feature activated")
setLoadingId(null)
},500)
}

const handleMedicineUpload = (e:any)=>{
const file = e.target.files[0]
if(file){
setMedicineImage(URL.createObjectURL(file))
toast.success("Medicine image uploaded")
}
}

const setReminder = ()=>{
if(!medicineName || !reminderTime){
toast.error("Enter medicine name and time")
return
}

setTimeout(()=>{
alert("Time to take " + medicineName)
},5000)

toast.success("Reminder set")
}

const bookAppointment = ()=>{
if(!appointmentName || !doctorType || !appointmentDate){
toast.error("Fill all appointment fields")
return
}

const appointment={
name:appointmentName,
doctor:doctorType,
date:appointmentDate
}

localStorage.setItem("appointment",JSON.stringify(appointment))

toast.success("Appointment booked successfully")

setAppointmentName("")
setDoctorType("")
setAppointmentDate("")
}

return(

<div className="min-h-screen pt-24 pb-16">

<section className="px-4 sm:px-6 lg:px-8 mb-12">
<div className="max-w-7xl mx-auto text-center">
<h1 className="text-4xl font-bold text-[#1E3A5F] mb-4">Our Services</h1>
<p className="text-lg text-gray-600">Caring Assistance Tailored for Seniors</p>
</div>
</section>

<section className="px-4 sm:px-6 lg:px-8 mb-16">
<div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">

{services.map(service=>(
<div key={service.id} className="bg-white rounded-xl shadow">

<div className="h-48 overflow-hidden">
<img src={service.image} className="w-full h-full object-cover"/>
</div>

<div className="p-6">
<h3 className="text-xl font-bold text-[#1E3A5F] mb-2">{service.title}</h3>
<p className="text-gray-600 text-sm mb-4">{service.description}</p>

<button
onClick={()=>handleLearnMore(service.id,service.title)}
className="btn-learn-more"
>
{loadingId===service.id ? "Loading..." : "Activate"}
</button>

</div>
</div>
))}

</div>
</section>

<section className="px-4 sm:px-6 lg:px-8 mb-16">
<div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow">

<h2 className="text-2xl font-bold mb-6 text-[#1E3A5F]">Book Doctor Appointment</h2>

<div className="grid md:grid-cols-3 gap-4">

<input
className="border p-2 rounded"
placeholder="Your Name"
value={appointmentName}
onChange={(e)=>setAppointmentName(e.target.value)}
/>

<input
className="border p-2 rounded"
placeholder="Doctor Type"
value={doctorType}
onChange={(e)=>setDoctorType(e.target.value)}
/>

<input
type="date"
className="border p-2 rounded"
value={appointmentDate}
onChange={(e)=>setAppointmentDate(e.target.value)}
/>

</div>

<button onClick={bookAppointment} className="mt-4 btn-primary-orange">
Book Appointment
</button>

</div>
</section>

<section className="px-4 sm:px-6 lg:px-8 mb-16">
<div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow">

<h2 className="text-2xl font-bold mb-6 text-[#1E3A5F]">Upload Medicine Image</h2>

<input type="file" onChange={handleMedicineUpload}/>

{medicineImage && (
<img src={medicineImage} className="mt-4 w-48 rounded"/>
)}

</div>
</section>

<section className="px-4 sm:px-6 lg:px-8">
<div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow">

<h2 className="text-2xl font-bold mb-6 text-[#1E3A5F]">Medicine Reminder</h2>

<div className="grid md:grid-cols-2 gap-4">

<input
className="border p-2 rounded"
placeholder="Medicine Name"
value={medicineName}
onChange={(e)=>setMedicineName(e.target.value)}
/>

<input
type="time"
className="border p-2 rounded"
value={reminderTime}
onChange={(e)=>setReminderTime(e.target.value)}
/>

</div>

<button onClick={setReminder} className="mt-4 btn-primary-orange">
Set Reminder
</button>

</div>
</section>

</div>

)
}