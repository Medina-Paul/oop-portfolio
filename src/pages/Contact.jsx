import profile from '../assets/profile.jpg';

function Contact() {
  return (
    <div className='py-12 px-4 flex justify-center w-full min-h-[80vh] items-center'>
      
      {/* Main Card Container */}
      <section className="bg-white border border-slate-200 shadow-xl rounded-2xl p-8 md:p-12 w-full max-w-4xl flex flex-col-reverse md:flex-row items-center gap-12">
        
        {/* Left Side: Contact Information */}
        <div className="w-full md:w-2/3 flex flex-col gap-6">
          
          {/* Header */}
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-bold text-slate-800 tracking-tight">Contact Me</h2>
          </div>

          {/* Interactive Contact Links */}
          <div className="flex flex-col gap-4 mt-2">
            
            {/* Email */}
            <a href="mailto:paulmedina645@gmail.com" className="flex items-center gap-5 p-4 rounded-xl bg-slate-50 hover:bg-red-50 hover:border-red-200 border border-slate-100 transition-all group">
              <div className="bg-slate-200 p-3 rounded-lg text-slate-600 group-hover:bg-red-500 group-hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email</p>
                <p className="font-semibold text-slate-700">paulmedina645@gmail.com</p>
              </div>
            </a>

            {/* GitHub */}
            <a href="https://github.com/Medina-Paul" target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 transition-all group">
              <div className="bg-slate-200 p-3 rounded-lg text-slate-600 group-hover:bg-slate-800 group-hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">GitHub</p>
                <p className="font-semibold text-slate-700">github.com/Medina-Paul</p>
              </div>
            </a>

            {/* Facebook */}
            <a href="https://www.facebook.com/paulfranciscomedina" target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 p-4 rounded-xl bg-slate-50 hover:bg-blue-50 hover:border-blue-200 border border-slate-100 transition-all group">
              <div className="bg-slate-200 p-3 rounded-lg text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Facebook</p>
                <p className="font-semibold text-slate-700">Paul Medina</p>
              </div>
            </a>

            {/* Mobile No */}
            <a href="tel:09662268381" className="flex items-center gap-5 p-4 rounded-xl bg-slate-50 hover:bg-green-50 hover:border-green-200 border border-slate-100 transition-all group">
              <div className="bg-slate-200 p-3 rounded-lg text-slate-600 group-hover:bg-green-500 group-hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Mobile Number</p>
                <p className="font-semibold text-slate-700">0966 226 8381</p>
              </div>
            </a>

          </div>
        </div>
      
        {/* Right Side: Profile Image */}
        <div className="w-full flex justify-center md:w-1/3">
          <div className="relative">
            <img 
              src={profile} 
              alt="Paul Medina" 
              className='w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-2xl border-4 border-white'
            />
            {/* Status Dot (Optional UI Touch) */}
            <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 w-5 h-5 bg-green-500 border-4 border-white rounded-full" title="Available for work"></div>
          </div>
        </div>

      </section>
    </div>
  );
}

export default Contact;