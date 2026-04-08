export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const isNP = lang === "np";

  return (
    <div className="min-w-screen ">
      {/* Hero Section */}
      <section className="relative py-20 md:py-0 overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900/20 -z-10"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          {/* Floating circles */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-20 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="text-left space-y-8 animate-fade-in-up">
              {/* Greeting */}
              <div className="space-y-4">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-linear-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 border border-blue-200 dark:border-blue-800">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                  <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                    {isNP ? "स्वागतम्" : "Welcome"}
                  </span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                  <span className="block"> {isNP ? "नमस्ते," : "Namaste,"} </span>
                  <span className="block mt-2">
                    <span className="bg-linear-to-br from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                      {isNP ? "म खिम हुँ" : "I'm Khim"}
                    </span>
                  </span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl">
                  {isNP 
                    ? "रचनात्मक फ्रन्टएन्ड डेभलपर र UI/UX डिजाइनर"
                    : "Creative Frontend Developer & UI/UX Designer"}
                </p>
              </div>

              {/* Email Contact */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-white/50 dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm">
                  <div className="p-3 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl">
                    <svg
                     className="w-6 h-6 text-white" 
                     fill="none"
                     stroke="currentColor" 
                     viewBox="0 0 24 24"
                    >
                      <path
                       strokeLinecap="round" 
                       strokeLinejoin="round" 
                       strokeWidth="2" 
                       d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {isNP ? "इमेल ठेगाना" : "Email Address"}
                    </p>
                    <a 
                      href="mailto:khimoli@gmail.com"
                      className="text-lg font-semibold text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                      khimoli@gmail.com
                    </a>
                  </div>
                  <button className="ml-auto p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <svg 
                      className="w-5 h-5 text-gray-500" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth="2" 
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" 
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Call to Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-3 bg-linear-to-br from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 hover:shadow-lg shadow-md">
                  {isNP ? "मेरो काम हेर्नुहोस्" : "View My Work"}
                </button>
                <button className="px-8 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-full font-semibold hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300">
                  {isNP ? "सम्पर्क गर्नुहोस्" : "Contact Me"}
                </button>
              </div>
            </div>

            {/* Right Column - Image/Illustration */}
            <div className="relative animate-fade-in-up animation-delay-300">
              <div className="relative mx-auto max-w-md">
                {/* Main profile container */}
                <div className="relative bg-linear-to-br from-blue-500 via-purple-500 to-pink-500 p-1 rounded-3xl shadow-2xl">
                  <div className="bg-white dark:bg-gray-900 rounded-2xl p-8">
                    {/* Profile image placeholder */}
                    <div className="w-48 h-48 mx-auto bg-linear-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-full flex items-center justify-center mb-6">
                      <span className="text-6xl">👩‍💻</span>
                    </div>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          3+
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {isNP ? "वर्ष" : "Years"}
                        </div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                          50+
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {isNP ? "प्रोजेक्ट" : "Projects"}
                        </div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <div className="text-2xl font-bold text-pink-600 dark:text-pink-400">
                          100%
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {isNP ? "संतुष्टि" : "Satisfaction"}
                        </div>
                      </div>
                    </div>
                    
                    {/* Tech badges */}
                    <div className="flex flex-wrap gap-2 justify-center">
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm">
                        React
                      </span>
                      <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-sm">
                        Next.js
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
                  <span className="text-2xl">🚀</span>
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-400 rounded-full flex items-center justify-center animate-pulse">
                  <span className="text-xl">💫</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills/Experience Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            {isNP ? "मेरो कौशलहरू" : "My Expertise"}
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                icon: "💻", 
                title: isNP ? "वेब डिभेलपमेन्ट" : "Web Development", 
                desc: isNP ? "आधुनिक वेब एप्लिकेसनहरू" : "Modern web applications",
              },
              { 
                icon: "🎨", 
                title: isNP ? "UI/UX डिजाइन" : "UI/UX Design", 
                desc: isNP ? "प्रयोगकर्ता-केन्द्रित डिजाइन" : "User-centered design",
              },
              { 
                icon: "📱", 
                title: isNP ? "मोबाइल रेस्पोन्सिभ" : "Mobile Responsive", 
                desc: isNP ? "सबै यन्त्रहरूको लागि" : "For all devices",
              },
              { 
                icon: "⚡", 
                title: isNP ? "द्रुत प्रदर्शन" : "Fast Performance", 
                desc: isNP ? "उत्कृष्ट प्रदर्शन" : "Optimized performance",
              }
            ].map((skill, index) => (
              <div 
                key={index}
                className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow hover:-translate-y-1 duration-300"
              >
                <div className="text-3xl mb-4">{skill.icon}</div>
                <h3 className="text-xl font-bold mb-2">{skill.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {isNP 
              ? "तपाईंको अर्को प्रोजेक्टको लागि सहयोग चाहानुहुन्छ?" 
              : "Ready to collaborate on your next project?"
            }
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            {isNP 
              ? "चलो एकसाथ असाधारण कुरा सिर्जना गरौं" 
              : "Let's create something extraordinary together"
            }
          </p>
          <a 
            href="mailto:khimoli@gmail.com"
            className="inline-flex items-center px-8 py-4 bg-linear-to-br from-blue-600 to-purple-600 text-white rounded-full font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 hover:shadow-xl shadow-lg"
          >
            {isNP ? "अहिले सम्पर्क गर्नुहोस्" : "Get In Touch Now"}
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  )
}