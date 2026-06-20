import React from 'react';

const Certificates = () => {
  const certificates = [
    { id: 1, title: 'Dicoding - Belajar Dasar Pemrograman Web', issuer: 'Dicoding Indonesia' },
    { id: 2, title: 'Machine Learning for Beginners', issuer: 'Kaggle' },
    { id: 3, title: 'Frontend Developer React', issuer: 'HackerRank' }
  ];

  return (
    <section id="certificates" className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">My <span className="text-emerald-400">Certificates</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Professional certifications and courses I have completed.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div key={cert.id} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 card-hover flex items-start">
              <div className="bg-emerald-500/10 p-3 rounded-lg mr-4">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-bold mb-1">{cert.title}</h3>
                <p className="text-slate-400 text-sm">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
