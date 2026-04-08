export default async function About({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const isNP = lang === "np";

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="mb-8">
        <div className="w-20 h-1 bg-blue-600 mb-6"></div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Left Column - Personal Info */}
        <div className="md:col-span-1">
          <div className="bg-linear-to-br from-gray-50 to-gray-100 p-6 rounded-lg shadow-sm">
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              {isNP ? "व्यक्तिगत जानकारी" : "Personal Information"}
            </h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-700 mb-1">KHIM OLI</h3>
                <p className="text-gray-600 text-sm">
                  {isNP ? "वेब डेभलपर" : "Web Developer"}
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-700 mb-1">
                  {isNP ? "ठेगाना" : "Address"}
                </h4>
                <p className="text-gray-600 text-sm">KALANKI, KATHMANDU NEPAL</p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-700 mb-1">
                  {isNP ? "सम्पर्क" : "Contact"}
                </h4>
                <p className="text-gray-600 text-sm">(977) 9823099978</p>
                <p className="text-gray-600 text-sm">olikhim@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Professional Info */}
        <div className="md:col-span-2">
          <div className="mb-8">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              {isNP 
                ? "म एक वेब डेभलपर हुँ जसलाई PHP र PHP-आधारित फ्रेमवर्कहरूको गहन ज्ञान छ।" 
                : "I'm a Web Developer with sound knowledge of PHP and PHP-based frameworks."
              }
            </p>
            
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold mb-4 text-gray-800">
                {isNP ? "वर्तमान पदहरू" : "Current Positions"}
              </h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-gray-800">Software Trainer</h4>
                  <p className="text-gray-600">Magnus Consultiong Group Pvt. Ltd.</p>
                  <p className="text-gray-500 text-sm mt-1">
                    {isNP 
                      ? "प्रशिक्षकको रूपमा कार्यरत" 
                      : "Working as a trainer"}
                  </p>
                </div>                
              </div>
            </div>
          </div>

          <div className="bg-linear-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              {isNP ? "कौशलहरू" : "Skills"}
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">PHP</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Laravel</span>
              <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Web Development</span>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Training</span>
            </div>
          </div>
        </div>
      </div>

      {/* Greeting Section */}
      <div className="mt-8 pt-8 border-t border-gray-200">
        <p className="text-gray-600 italic">
          {isNP 
            ? "स्वागतम्। म आफ्नो परिचय एक वेब डेभलपरको रूपमा दिन चाहन्छु।" 
            : "Greetings. I would like to introduce myself as a Web Developer."
          }
        </p>
      </div>
    </div>
  )
}