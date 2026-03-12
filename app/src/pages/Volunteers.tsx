import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const steps = [
  {
    number: 1,
    title: 'Sign Up',
    description: 'Create your volunteer profile and set your availability.',
    image: '/step-signup.jpg',
  },
  {
    number: 2,
    title: 'Receive Alerts',
    description: 'Get notified when an elderly person nearby needs help.',
    image: '/step-alerts.jpg',
  },
  {
    number: 3,
    title: 'Assist Seniors',
    description: 'Respond quickly to provide assistance and support.',
    image: '/step-assist.jpg',
  },
];

const volunteerLocations = [
  { id: 1, lat: 25, lng: 30, name: 'John D.', type: 'Medical Support' },
  { id: 2, lat: 45, lng: 55, name: 'Sarah M.', type: 'Companion Care' },
  { id: 3, lat: 35, lng: 65, name: 'Mike R.', type: 'Transportation' },
  { id: 4, lat: 55, lng: 40, name: 'Emma K.', type: 'Meal Delivery' },
  { id: 5, lat: 40, lng: 50, name: 'David P.', type: 'Medical Support' },
  { id: 6, lat: 50, lng: 60, name: 'Lisa T.', type: 'Companion Care' },
];

export default function Volunteers() {
  const [hoveredVolunteer, setHoveredVolunteer] = useState<number | null>(null);

  const handleLearnMore = (stepTitle: string) => {
    toast.info(`${stepTitle} - More details coming soon!`);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-[#1E3A5F] mb-4 font-['Poppins']">
                Join Our Volunteer Network
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Make a Difference in Your Community by Assisting Seniors
              </p>
              <Link to="/signup">
                <button className="btn-primary-orange">
                  Sign Up Now
                </button>
              </Link>
            </div>

            {/* Right Image */}
            <div className="relative">
              <img
                src="/volunteer-hero.jpg"
                alt="Volunteer Network"
                className="w-full rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1E3A5F] text-center mb-12 font-['Poppins']">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                {/* Step Number */}
                <div className="w-16 h-16 bg-[#F97316] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {step.number}
                </div>
                
                {/* Image */}
                <div className="h-40 mb-4 flex items-center justify-center">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="max-h-full w-auto"
                  />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-[#1E3A5F] mb-2 font-['Poppins']">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {step.description}
                </p>
                <button
                  onClick={() => handleLearnMore(step.title)}
                  className="btn-learn-more"
                >
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Map Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1E3A5F] text-center mb-4 font-['Poppins']">
            Active Volunteers Near You
          </h2>
          <p className="text-gray-600 text-center mb-8">
            See our volunteers ready to help in your area
          </p>
          
          {/* Stylized Map */}
          <div className="relative bg-blue-50 rounded-2xl overflow-hidden h-[400px] border-2 border-blue-100">
            {/* Map Grid Pattern */}
            <div className="absolute inset-0 opacity-30">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#3B82F6" strokeWidth="0.3"/>
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#grid)" />
              </svg>
            </div>

            {/* Roads */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1="0" y1="50" x2="100" y2="50" stroke="#94A3B8" strokeWidth="2" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="#94A3B8" strokeWidth="2" />
              <line x1="0" y1="25" x2="100" y2="75" stroke="#CBD5E1" strokeWidth="1" />
              <line x1="0" y1="75" x2="100" y2="25" stroke="#CBD5E1" strokeWidth="1" />
            </svg>

            {/* Volunteer Markers */}
            {volunteerLocations.map((volunteer) => (
              <div
                key={volunteer.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                style={{ left: `${volunteer.lng}%`, top: `${volunteer.lat}%` }}
                onMouseEnter={() => setHoveredVolunteer(volunteer.id)}
                onMouseLeave={() => setHoveredVolunteer(null)}
              >
                <div className="relative">
                  {/* Pulsing Ring */}
                  <div className="absolute inset-0 w-4 h-4 bg-[#F97316] rounded-full animate-ping opacity-75" />
                  
                  {/* Marker */}
                  <div className="relative w-4 h-4 bg-[#F97316] rounded-full border-2 border-white shadow-lg" />
                  
                  {/* Tooltip */}
                  {hoveredVolunteer === volunteer.id && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-10">
                      <div className="bg-white px-3 py-2 rounded-lg shadow-lg whitespace-nowrap border border-gray-100">
                        <p className="text-sm font-semibold text-[#1E3A5F]">{volunteer.name}</p>
                        <p className="text-xs text-[#F97316]">{volunteer.type}</p>
                      </div>
                      <div className="w-2 h-2 bg-white transform rotate-45 absolute left-1/2 -translate-x-1/2 -bottom-1 border-r border-b border-gray-100" />
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-3 rounded-xl shadow-lg">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-3 h-3 bg-[#F97316] rounded-full" />
                <span className="text-sm text-gray-700">Active Volunteer</span>
              </div>
              <p className="text-xs text-gray-500 ml-5">{volunteerLocations.length} volunteers online</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '500+', label: 'Active Volunteers' },
              { value: '2,500+', label: 'Seniors Helped' },
              { value: '10,000+', label: 'Service Hours' },
              { value: '98%', label: 'Satisfaction Rate' },
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-orange-50 rounded-xl">
                <p className="text-3xl font-bold text-[#F97316] mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#1E3A5F] mb-4 font-['Poppins']">
            Become a Volunteer Today
          </h2>
          <p className="text-gray-600 mb-8">
            Join our community of caring individuals making a real difference in seniors&apos; lives.
          </p>
          <Link to="/signup">
            <button className="btn-primary-orange">
              Join Now
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
