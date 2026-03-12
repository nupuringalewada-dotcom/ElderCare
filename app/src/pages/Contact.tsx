import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, User, MessageSquare } from 'lucide-react'
import { toast } from 'sonner'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const [chatInput, setChatInput] = useState('')
  const [messages, setMessages] = useState<string[]>([])

  const [emergencyName, setEmergencyName] = useState('')
  const [emergencyHospital, setEmergencyHospital] = useState('')
  const [condition, setCondition] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in required fields')
      return
    }

    localStorage.setItem('contactMessage', JSON.stringify(formData))

    toast.success('Message sent successfully')

    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    })
  }

  const sendChat = () => {
    if (!chatInput) return
    setMessages([...messages, chatInput])
    setChatInput('')
  }

  const sendEmergency = () => {
    if (!emergencyName || !emergencyHospital) {
      toast.error('Enter patient name and hospital')
      return
    }

    const emergencyData = {
      patient: emergencyName,
      hospital: emergencyHospital,
      condition: condition,
    }

    localStorage.setItem('emergencyRequest', JSON.stringify(emergencyData))

    toast.success('Emergency request sent')

    setEmergencyName('')
    setEmergencyHospital('')
    setCondition('')
  }

  return (
    <div className="min-h-screen pt-24 pb-16">

      <section className="px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <h1 className="text-4xl font-bold text-[#1E3A5F] mb-4">Contact Us</h1>
        <p className="text-lg text-gray-600">We are here to help you</p>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6">

          <a href="tel:108" className="contact-card">
            <Phone className="w-6 h-6 text-[#F97316]" />
            <p className="text-[#F97316] font-medium">Call Ambulance</p>
          </a>

          <a href="mailto:support@carebridge.com" className="contact-card">
            <Mail className="w-6 h-6 text-blue-500" />
            <p className="text-blue-500 text-sm">support@carebridge.com</p>
          </a>

          <a
            href="https://maps.google.com/?q=hospital+near+me"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <MapPin className="w-6 h-6 text-green-500" />
            <p className="text-gray-600 text-sm">Find Nearby Hospitals</p>
          </a>

          <div className="contact-card">
            <Clock className="w-6 h-6 text-purple-600" />
            <p className="text-gray-600 text-sm">24/7 Emergency Support</p>
          </div>

        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-6 text-[#1E3A5F]">Send Message</h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field"
            />

            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="input-field"
            />

            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="input-field"
            />

            <textarea
              placeholder="Your Message"
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="input-field"
            />

            <button className="btn-primary-orange w-full flex justify-center items-center gap-2">
              <Send className="w-5 h-5" />
              Send Message
            </button>

          </form>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-6 text-[#1E3A5F]">Emergency Admission</h2>

          <div className="grid md:grid-cols-2 gap-4">

            <input
              placeholder="Patient Name"
              value={emergencyName}
              onChange={(e) => setEmergencyName(e.target.value)}
              className="input-field"
            />

            <select
              value={emergencyHospital}
              onChange={(e) => setEmergencyHospital(e.target.value)}
              className="input-field"
            >
              <option value="">Select Hospital</option>
              <option>Apollo Hospital</option>
              <option>Fortis Hospital</option>
              <option>City Care Hospital</option>
            </select>

          </div>

          <textarea
            placeholder="Condition Description"
            rows={3}
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="input-field mt-4"
          />

          <button onClick={sendEmergency} className="btn-primary-orange mt-4">
            Send Emergency Request
          </button>

        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-6 text-[#1E3A5F]">Live Chat Support</h2>

          <div className="border rounded p-4 h-40 overflow-y-auto mb-4">
            {messages.map((msg, i) => (
              <p key={i} className="text-sm">{msg}</p>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="input-field flex-1"
              placeholder="Type message"
            />
            <button onClick={sendChat} className="btn-primary-orange">Send</button>
          </div>

        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden">
          <iframe
            src="https://maps.google.com/maps?q=hospital%20near%20me&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="350"
          ></iframe>
        </div>
      </section>

    </div>
  )
}