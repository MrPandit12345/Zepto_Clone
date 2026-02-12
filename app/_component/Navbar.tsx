import { FaRegUserCircle } from "react-icons/fa";
import { BsCart4 } from "react-icons/bs";
import { CiSearch } from "react-icons/ci";

const Navbar = () => {
  return (
    <div className="bg-white shadow-md">
      <div className="max-w-6xl container mx-auto px-2 py-3 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-purple-900">Zepto</h1>
        <div className='max-w-[70%] relative flex items-center gap-x-4 rounded-lg border bg-white px-4 py-3'>
            <CiSearch size={24} className="absolute left-3 text-black font-bold"/>
            <input className="mx-3 px-4 w-lg outline-none text-black" type="text" placeholder="Search products..."/>
        </div>
        <nav className="flex flex-row space-x-4">
          <button className="text-black hover:text-gray-700"><FaRegUserCircle size={32} className="text-2xl"/></button>
          <button className="text-black hover:text-gray-700"><BsCart4 size={32} className="text-2xl"/></button>
        </nav>
      </div>
    </div>
  )
}

export default Navbar
