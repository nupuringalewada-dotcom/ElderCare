import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Send, User } from 'lucide-react'
import { toast } from 'sonner'

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.phone || !formData.message) {
      toast.error('Please fill in all fields')
      return
    }
    localStorage.setItem('homeContact', JSON.stringify(formData))
    toast.success('Message sent successfully')
    setFormData({ name: '', phone: '', message: '' })
  }

  const handleEmergency = () => {
    toast.success('Calling Ambulance...')
    setTimeout(() => {
      window.location.href = 'tel:108'
    }, 500)
  }

  return (
    <div className="min-h-screen">

      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-[#1E3A5F] mb-4">
              Get in Touch with <span className="text-[#F97316]">ElderCare Connect</span>
            </h1>

            <p className="text-lg text-gray-600 mb-8">
              We are here to assist seniors and families with care and support.
            </p>

            <div className="flex gap-4 justify-center lg:justify-start">

              <Link to="/contact">
                <button className="btn-primary-orange flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Contact Support
                </button>
              </Link>

              <button
                onClick={handleEmergency}
                className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Emergency SOS
              </button>

            </div>
          </div>

          <div>
            <img
              src="/contact-hero.jpg"
              className="w-full rounded-2xl shadow-xl"
            />
          </div>

        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <a href="tel:108" className="contact-card">
            <Phone className="w-6 h-6 text-[#F97316]" />
            <p className="text-[#F97316] font-medium">Emergency Call 108</p>
          </a>

          <a href="mailto:support@eldercareconnect.com" className="contact-card">
            <Mail className="w-6 h-6 text-blue-500" />
            <p className="text-blue-500 text-sm">support@eldercareconnect.com</p>
          </a>

          <a
            href="https://maps.google.com/?q=hospital+near+me"
            target="_blank"
            className="contact-card"
          >
            <MapPin className="w-6 h-6 text-green-500" />
            <p className="text-gray-600 text-sm">Nearby Hospitals</p>
          </a>

          <div className="contact-card">
            <Clock className="w-6 h-6 text-purple-600" />
            <p className="text-gray-600 text-sm">24/7 Support</p>
          </div>

        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">

          <h2 className="text-2xl font-bold text-[#1E3A5F] mb-6">
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              value={formData.name}
              placeholder="Your Name"
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field"
            />

            <input
              type="tel"
              value={formData.phone}
              placeholder="Phone Number"
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="input-field"
            />

            <textarea
              rows={4}
              value={formData.message}
              placeholder="Your Message"
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="input-field"
            />

            <button className="btn-primary-orange w-full flex items-center justify-center gap-2">
              <Send className="w-5 h-5" />
              Send Message
            </button>

          </form>

        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-[#1E3A5F] mb-4">
          Ready to Get Started?
        </h2>

        <p className="text-gray-600 mb-8">
          Join our community helping seniors stay safe and supported.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <Link to="/signup">
            <button className="btn-primary-orange">
              Sign Up Now
            </button>
          </Link>

          <Link to="/services">
            <button className="btn-outline-orange">
              Explore Services
            </button>
          </Link>

        </div>
      </section>

    </div>
  )
}