import { Link } from "react-router-dom";
import { User, ChevronDown, Menu, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import ToggleTheme from "./ToggleTheme";
const Navbar = () => {
    // Desktop User
    const [desktopOpen, setDesktopOpen] = useState(false)
    // Mobile Menu
    const [menuOpen,setMenuOpen] = useState(false)
    // Mobile User
    const [mobileOpen, setMobileOpen] = useState(false)
    const dropdownRef = useRef()
    const menuRef = useRef()
    const buttonRef = useRef()
    const mobileDropdownRef = useRef()
    const topHeaderRef = useRef()
    useEffect(() => {
        function handleClickOutside(e){
            // Desktop User
            if(desktopOpen && dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDesktopOpen(false);
            }
            // Mobile Menu
            if(menuOpen && menuRef.current && !menuRef.current.contains(e.target) && 
            buttonRef.current && !buttonRef.current.contains(e.target) &&
            topHeaderRef.current && !topHeaderRef.current.contains(e.target)
            ) {
                setMenuOpen(false)
            }
            // Mobile User
            if(mobileOpen && mobileDropdownRef.current &&
            !mobileDropdownRef.current.contains(e.target)
            ){
                setMobileOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return() => {
        document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [desktopOpen, menuOpen, mobileOpen])


    return (
        <header
        className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm z-40">
            <div 
            ref={topHeaderRef}
            className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
                <Link 
                to='/'
                className="text-2xl text-blue-600 font-bold">
                    Todo App
                </Link>
                <div className="flex items-center gap-2 lg:hidden">
                    <button 
                    ref={buttonRef}
                    className="hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-xl cursor-pointer transition-all duration-300"
                    onClick={(e) => { 
                        e.stopPropagation()
                        setMenuOpen((prev) => !prev)
                    }}
                    >
                        {menuOpen ? <X/> : <Menu/>}
                    </button>
                    <ToggleTheme/>
                </div>
                <nav className="hidden lg:flex items-center gap-4 xl:gap-6 font-medium">
                    <Link to='/'
                    className="hover:text-blue-500 transition-colors duration-200"
                    >
                        Home
                    </Link>
                    <Link to='/add'
                    className="bg-blue-500 hover:bg-blue-600 text-white text-sm sm:text-base font-medium px-5 py-2 rounded-xl transition-colors duration-200"
                    >
                        Add Task
                    </Link>
                    {/* Desktop User */}
                    <div 
                    className="relative"
                    ref={dropdownRef}
                    >
                        <button 
                        onClick={(e) => { 
                            e.stopPropagation()
                            setDesktopOpen((prev) => !prev)
                        }}
                        className="flex items-center gap-1 p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl cursor-pointer transition-all duration-300"
                        >
                        <User/>
                        <ChevronDown 
                        size={16}
                        className= {`transition-transform duration-300 ${
                            desktopOpen ? 'rotate-180' : ''
                        }`}
                        />
                        </button>
                        {desktopOpen && (
                            <div className="absolute right-0 mt-2 bg-white dark:bg-gray-700 w-44 shadow-2xl rounded-xl overflow-hidden z-50">
                                <Link to='/signin'
                                onClick={() => setDesktopOpen(false)}
                                className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded transition-all duration-300"
                                >
                                    SignIn
                                </Link>
                                <Link to='/signup'
                                onClick={() => setDesktopOpen(false)}
                                className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded transition-all duration-300"
                                >
                                    SignUp
                                </Link>
                            </div>
                        )}
                    </div>
                    <ToggleTheme/>
                </nav>
            </div>
            {/* Mobile Menu */}
            {menuOpen && (
                <div 
                ref={menuRef}
                className="w-full flex flex-col items-start gap-3 sm:gap-4 px-4 sm:px-6 py-6 border-t border-gray-200 dark:border-gray-800 lg:hidden"
                >
                    <Link to= '/'
                    onClick={() => setMenuOpen(false)}
                    className="w-full hover:text-blue-500 text-sm sm:text-base transition-colors duration-200"
                    >
                        Home
                    </Link>
                    <Link to= '/add'
                    onClick={() => setMenuOpen(false)}
                    className="w-full sm:w-fit bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-xl text-sm sm:text-base transition-colors duration-200"
                    >
                        Add Task
                    </Link>
                    {/* Mobile User */}
                    <div 
                    ref={mobileDropdownRef}
                    className="flex flex-col items-start"
                    >
                        <button 
                        onClick={(e) => { 
                            e.stopPropagation()
                            setMobileOpen((prev) => !prev)
                        }}
                        className="w-full flex items-center justify-between  hover:bg-gray-100 dark:hover:bg-gray-800 px-3 py-2 rounded-xl cursor-pointer transition-all duration-300">
                            <User/>
                            <ChevronDown size={16}
                            className= {`transition-transform duration-300 ${
                                mobileOpen ?'rotate-180' : ''
                            }`}
                            />
                        </button>
                        {mobileOpen && (
                            <div className="w-full flex flex-col gap-2 pl-2 mt-2">
                                <Link to= '/signin'
                                onClick={() => setMobileOpen(false)}
                                className="w-full hover:bg-gray-100 dark:hover:bg-gray-700 px-4 py-3 rounded-xl text-sm sm:text-base transition-all duration-300"
                                >
                                    Sign In
                                </Link>
                                <Link to= '/signup'
                                onClick={() => setMobileOpen(false)}
                                className="w-full hover:bg-gray-100 dark:hover:bg-gray-700 px-4 py-3 rounded-xl text-sm sm:text-base transition-all duration-300"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </header>
    )
};

export default Navbar;
