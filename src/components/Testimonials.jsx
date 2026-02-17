const Testimonials = () => {

  const testimonials = [
    {
      name: "Dr. Adebayo Okonkwo",
      role: "Environmental Science",
      institution: "University of Lagos",
      quote: "Researcher Hub has transformed how I share my coastal erosion research. The platform makes collaboration effortless.",
      avatar: "AO"
    },
    {
      name: "Prof. Chinwe Okeke",
      role: "Agricultural Science",
      institution: "University of Nigeria, Nsukka",
      quote: "Finally, a space where Nigerian researchers can connect and share knowledge. The blogging feature is invaluable.",
      avatar: "CO"
    },
    {
      name: "Dr. Ibrahim Musa",
      role: "Public Health",
      institution: "Ahmadu Bello University",
      quote: "The networking capabilities have helped me find collaborators I never would have discovered otherwise.",
      avatar: "IM"
    }
  ];

  return (
    <>
    <div id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by Leading Researchers
          </h2>
          <p className="text-xl text-gray-600">
            See what our community members are saying
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
              <p className="text-sm text-gray-500">{testimonial.institution}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Join the Community?
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          Start connecting with fellow researchers today. It's free and takes less than 2 minutes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-white hover:bg-gray-100 text-blue-600 rounded-lg font-semibold text-lg transition-colors">
            Create Your Profile
          </button>
          <button className="px-8 py-4 bg-transparent hover:bg-white/10 text-white border-2 border-white rounded-lg font-semibold text-lg transition-colors">
            Watch Demo
          </button>
        </div>
      </div>
    </div>
    </>
  )
}; 

export default Testimonials