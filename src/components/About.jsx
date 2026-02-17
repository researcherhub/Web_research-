import { Award, CheckCircle, Globe, Zap } from "lucide-react";

const About = () => {
  return (
    <div id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Built for Nigerian Researchers, By Researchers
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Researcher Hub is a digital platform dedicated to enhancing collaboration and visibility within Nigeria's vibrant research community. We provide a professional social network where researchers can share real-time progress, insights, and discoveries.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              From environmental science to public health, agricultural innovation to biotechnology, our platform connects brilliant minds across all disciplines and institutions.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Enhanced Visibility</h4>
                  <p className="text-gray-600">Showcase your research to a dedicated Nigerian audience</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Meaningful Connections</h4>
                  <p className="text-gray-600">Network with peers in similar or complementary fields</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Knowledge Sharing</h4>
                  <p className="text-gray-600">Publish updates and blog posts with ease</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-purple-200 rounded-2xl blur-2xl opacity-30"></div>
            <div className="relative bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <Globe className="w-8 h-8 text-blue-600" />
                  <div>
                    <div className="font-semibold text-gray-900">Pan-Nigerian Network</div>
                    <div className="text-sm text-gray-600">Connect across all states and institutions</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-lg border border-purple-100">
                  <Award className="w-8 h-8 text-purple-600" />
                  <div>
                    <div className="font-semibold text-gray-900">Verified Researchers</div>
                    <div className="text-sm text-gray-600">Institutional authentication and verification</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg border border-green-100">
                  <Zap className="w-8 h-8 text-green-600" />
                  <div>
                    <div className="font-semibold text-gray-900">Real-Time Updates</div>
                    <div className="text-sm text-gray-600">Share progress as it happens</div>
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

export default About;