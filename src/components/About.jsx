import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2">
            <div className="relative">
              {/* Image placeholder since no actual image is provided */}
              <div className="w-full aspect-square md:aspect-[4/5] bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 flex items-center justify-center relative z-10">
                <svg className="w-32 h-32 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="absolute top-4 -right-4 w-full h-full border-2 border-blue-500 rounded-2xl z-0"></div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">About <span className="text-blue-500">Me</span></h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              I am a recent graduate with a diploma in Telecommunication Engineering (D3 Teknik Telekomunikasi). 
              My academic journey has provided me with a strong foundation in problem-solving and technical systems, 
              which I have expanded into the world of software engineering.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              My expertise spans across Fullstack Web Development, Artificial Intelligence, and Mobile App Development. 
              I enjoy bridging the gap between hardware and software, leveraging my background to build IoT solutions, 
              as well as creating seamless user experiences and intelligent data-driven applications.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <h3 className="text-blue-400 font-bold text-xl mb-1">3+</h3>
                <p className="text-slate-400 text-sm">Years of Learning</p>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <h3 className="text-blue-400 font-bold text-xl mb-1">10+</h3>
                <p className="text-slate-400 text-sm">Projects Completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
