import { Link } from 'react-router-dom';

function Navbar() {
  return (
    // 1. Made the nav a flexbox that centers its children
    // 2. Added 'relative' so the title knows where to anchor itself
    <nav className="text-sm md:text-md w-full flex justify-between  md:relative flex md:justify-center items-center py-4 px-2 bg-black text-white">
      

      <a href="https://github.com/Medina-Paul" target="_blank" rel="noopener noreferrer" className="px-2 md:absolute left-8 m-0">Medina-Paul </a>
      
      {/* 4. Removed the wrapper div; the nav handles the centering now */}
      <ul className='flex gap-2 list-none m-0 p-0'>
        <li><Link className='py-3 px-2 rounded-md transition-colors hover:bg-gray-600' to="/">Home</Link></li>
        <li><Link className='py-3 px-2 rounded-md transition-colors hover:bg-gray-600' to="/midterm">Midterm</Link></li>
        <li><Link className='py-3 px-2 rounded-md transition-colors hover:bg-gray-600' to="/final">Final</Link></li>
        <li><Link className='py-3 px-2 rounded-md transition-colors hover:bg-gray-600' to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;