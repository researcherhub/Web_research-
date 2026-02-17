import { Users, FileText, TrendingUp, Shield } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: Users,
      title: "Connect & Collaborate",
      description: "Network with researchers across Nigeria, discover colleagues in your field, and build meaningful professional relationships."
    },
    {
      icon: FileText,
      title: "Share Your Research",
      description: "Publish blog posts, share progress updates, and showcase your ongoing work to the research community in real-time."
    },
    {
      icon: TrendingUp,
      title: "Gain Visibility",
      description: "Increase the impact of your research with a dedicated platform designed specifically for Nigerian researchers."
    },
    {
      icon: Shield,
      title: "Verified Profiles",
      description: "Build trust with verified researcher profiles linked to recognized Nigerian institutions and universities."
    }
  ];

  return (
    <div id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to Thrive
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful features designed specifically for the Nigerian research community
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  )
}; 

export default Features;