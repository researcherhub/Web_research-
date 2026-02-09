import { ArrowRight, CheckCircle, Zap } from "lucide-react";

const Hero = () => {
  const ZapIcon = () => {
    return <Zap className="w-4 h-4" />
  }
  const ArrowRightIcon = () => {
    return <ArrowRight className="w-5 h-5" />
  }
  const CheckCircleIcon = () => {
    return <CheckCircle className="w-4 h-4 text-green-500" />
  }

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 hero_bg">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
              <ZapIcon />
              Nigeria's Premier Research Network
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Connect. Collaborate. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Advance Research.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join Nigeria's vibrant community of researchers. Share your work, discover collaborators, and contribute to groundbreaking research across diverse fields.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-lg flex items-center justify-center gap-2 transition-colors">
                Join the Community
                <ArrowRightIcon />
              </button>
              <button className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 rounded-lg font-semibold text-lg transition-colors">
                Learn More
              </button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircleIcon />
                <span>Free to join</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircleIcon />
                <span>Verified profiles</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircleIcon />
                <span>Active community</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl blur-3xl opacity-20"></div>
            <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-200 p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    AO
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Dr. Adebayo Okonkwo</h3>
                    <p className="text-sm text-gray-600">Environmental Science • UNILAG</p>
                    <p className="mt-2 text-gray-700">Exciting progress on our coastal erosion study! Early analysis shows significant correlation...</p>
                    <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                      <span>24 likes</span>
                      <span>8 comments</span>
                    </div>
                  </div>
                </div>
                  
                <div className="border-t border-gray-100 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                      CO
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">Prof. Chinwe Okeke</h4>
                      <p className="text-xs text-gray-600">Agricultural Science • UNN</p>
                    </div>
                    <button className="px-4 py-1.5 bg-blue-600 text-white rounded-full text-sm font-medium">
                      Follow
                    </button>
                  </div>
                </div>
                  
                <div className="border-t border-gray-100 pt-6">
                  <div className="flex items-center justify-between">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">342</div>
                      <div className="text-xs text-gray-600">Connections</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">89</div>
                      <div className="text-xs text-gray-600">Views</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">15</div>
                      <div className="text-xs text-gray-600">Posts</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero;