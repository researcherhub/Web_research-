const Stats = () => {
  const stats = [
    { number: "500+", label: "Active Researchers" },
    { number: "50+", label: "Institutions" },
    { number: "1000+", label: "Research Posts" },
    { number: "20+", label: "Fields of Study" }
  ];
  
  return (
    <div className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-blue-100 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


export default Stats;