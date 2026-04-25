import profile from '../assets/profile.jpg';

function Home() {
  return (
    <div className="py-12 px-4 flex flex-col items-center w-full min-h-[80vh] gap-8">
      
      {/* 1. PROFILE "HERO" CARD */}
      <section className="bg-white border border-slate-200 shadow-xl rounded-2xl p-8 md:p-12 w-full max-w-4xl flex flex-col-reverse md:flex-row items-center gap-12 relative overflow-hidden">
        
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-red-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

        {/* Left Side: Text & Details */}
        <div className="w-full md:w-2/3 flex flex-col relative z-10">
          
          {/* Greeting */}
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-2">
              Hello, I'm Paul.
            </h1>
            <p className="text-lg text-slate-500 font-medium">
              Welcome to my Academic E-Portfolio.
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Full Name */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-50 text-red-500 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</p>
                <p className="font-semibold text-slate-800">Paul Benedict M. Medina</p>
              </div>
            </div>

            {/* Course */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-500 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Course</p>
                <p className="font-semibold text-slate-800">Object-Oriented Programming</p>
              </div>
            </div>

            {/* School */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">School</p>
                <p className="font-semibold text-slate-800">PUP, Manila</p>
              </div>
            </div>

            {/* Section */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-50 text-green-500 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="9" x2="20" y2="9"></line><line x1="4" y1="15" x2="20" y2="15"></line><line x1="10" y1="3" x2="8" y2="21"></line><line x1="16" y1="3" x2="14" y2="21"></line></svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Section</p>
                <p className="font-semibold text-slate-800">BSIT 2-1</p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Profile Image */}
        <div className="w-full flex justify-center md:w-1/3 relative z-10">
          <img 
            src={profile} 
            alt="Paul Benedict M. Medina" 
            className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-2xl border-4 border-white transition-transform duration-500 hover:scale-105"
          />
        </div>
      </section>

      {/* 2. INTRODUCTION CARD */}
      <section className="bg-slate-800 text-white shadow-xl rounded-2xl p-8 md:p-10 w-full max-w-4xl relative overflow-hidden flex items-start gap-6">
        
        {/* Accent Bar */}
        <div className="hidden md:block w-2 h-full absolute left-0 top-0 bg-red-500"></div>
        
        {/* Quote Icon */}
        <div className="hidden md:block text-slate-600 opacity-50 pt-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4 tracking-wide text-slate-100">Project Introduction</h2>
          <p className="text-lg text-slate-300 leading-relaxed text-justify">
            This e-portfolio presents my Midterm Project in <strong className="text-white">Object-Oriented Programming</strong> created using React and Tailwind CSS. 
            It includes quizzes, activities, and exams that demonstrate my understanding of OOP concepts, logic structures, and Java applications.
          </p>
        </div>
      </section>

    </div>
  );
}

export default Home;