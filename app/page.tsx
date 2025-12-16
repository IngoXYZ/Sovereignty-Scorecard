
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import UserForm from '@/components/user-form';
import { DollarSign, Brain, Globe, Target, Compass, Heart } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl font-bold text-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                The Sovereignty Scorecard
              </span>
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Assess your current sovereignty in the AI age. Based on Carl Jung's individuation process, 
              this scorecard helps identify your shadow areas and establish a baseline for your transformation.
            </p>
            <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
              <strong>Categories:</strong> Economic (income independence), Existential (purpose alignment), 
              and Geographic (location freedom). Your score is the entry point to true freedom – upgrade to the 
              Intensive course for in-depth strategies.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="text-3xl font-bold text-black mb-2">24</div>
              <p className="text-sm text-gray-600 uppercase tracking-wide">Questions</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="text-3xl font-bold text-black mb-2">3</div>
              <p className="text-sm text-gray-600 uppercase tracking-wide">Dimensions</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="text-3xl font-bold text-black mb-2">10-15</div>
              <p className="text-sm text-gray-600 uppercase tracking-wide">Minutes</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="text-3xl font-bold text-black mb-2">100%</div>
              <p className="text-sm text-gray-600 uppercase tracking-wide">Free</p>
            </div>
          </div>

          {/* Categories Preview */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-white/80 border border-gray-200 hover:shadow-lg transition-all hover:scale-105">
              <CardHeader className="pb-3 text-center">
                <DollarSign className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                <CardTitle className="text-base font-medium text-black">Economic Liberation</CardTitle>
                <CardDescription className="text-xs">Income Independence</CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-white/80 border border-gray-200 hover:shadow-lg transition-all hover:scale-105">
              <CardHeader className="pb-3 text-center">
                <Brain className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                <CardTitle className="text-base font-medium text-black">Existential Liberation</CardTitle>
                <CardDescription className="text-xs">Purpose Alignment</CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-white/80 border border-gray-200 hover:shadow-lg transition-all hover:scale-105">
              <CardHeader className="pb-3 text-center">
                <Globe className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                <CardTitle className="text-base font-medium text-black">Geographic Liberation</CardTitle>
                <CardDescription className="text-xs">Location Independence</CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Jung Quote */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-8 mb-12 max-w-3xl mx-auto border border-purple-100">
            <p className="text-lg italic text-gray-800 mb-3">
              "Until you make the unconscious conscious, it will direct your life and you will call it fate."
            </p>
            <p className="text-sm font-semibold text-gray-700">— Carl Jung</p>
          </div>
        </div>
      </section>

      {/* User Form Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-white shadow-xl border-0">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-3xl font-bold text-black mb-4">Begin Your Assessment</CardTitle>
              <CardDescription className="text-lg text-gray-700">
                Enter your details to receive your personalized sovereignty assessment
              </CardDescription>
            </CardHeader>
            <CardContent className="px-8 pb-8">
              <UserForm />
            </CardContent>
          </Card>
        </div>
      </section>

    </div>
  );
}
