import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
const SignUp = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    function handleSignUp(e){
        e.preventDefault()
        try{
            setLoading(true)
            const userData = {
                name: name.trim(),
                email: email.trim(),
                password: password.trim()
            }
            localStorage.setItem('user', JSON.stringify(userData))
            localStorage.setItem('isLoggedIn', 'true')
            navigate('/')
        } catch(error) {
            console.log(error)
        } finally{
            setLoading(false)
        }
    }
    return (
        <section className="min-h-screen flex items-start justify-center px-3 sm:px-4 pt-10 sm:pt-16 pb-6">
            <div className="w-full max-w-lg mx-auto">
                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 sm:p-6
                rounded-2xl sm:rounded-3xl shadow-2xl">
                    <div className="mb-6">
                        <h1 className="text-gray-800 dark:text-white text-2xl font-bold">
                            Create Account
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                            Create your account to continue
                        </p>
                    </div>
                    {/* Form */}
                    <form onSubmit={handleSignUp}
                    className="space-y-5"
                    >
                        <div className="space-y-2">
                            <label className="text-gray-700 dark:text-gray-300 text-sm font-medium">
                                Full Name
                            </label>
                            <div className="relative">
                                <User size={18} 
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input type="text" 
                                placeholder="Enter your name"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={loading}
                                className="w-full outline-none bg-gray-50 dark:bg-gray-800 
                                text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700
                                py-3 sm:py-4 px-4 pl-11 rounded-2xl focus:border-blue-500 
                                transition-all duration-300 text-sm sm:text-base"
                                />
                            </div>
                        </div>
                        {/* Email */}
                        <div className="space-y-2">
                            <label className="text-gray-700 dark:text-gray-300 text-sm font-medium">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail size={18} 
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input type="email" 
                                placeholder="Enter your email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={loading}
                                className="w-full outline-none bg-gray-50 dark:bg-gray-800 
                                text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700
                                py-3 sm:py-4 px-4 pl-11 rounded-2xl focus:border-blue-500 
                                transition-all duration-300 text-sm sm:text-base"
                                />
                            </div>
                        </div>
                        {/* Password */}
                        <div className="space-y-2">
                            <label className="text-gray-700 dark:text-gray-300 text-sm font-medium">
                                Password
                            </label>
                            <div className="relative">
                                <Lock size={18} 
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input type={showPassword ? 'text' : 'password'} 
                                placeholder="Create a password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={loading}
                                className="w-full outline-none bg-gray-50 dark:bg-gray-800 
                                text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700
                                py-3 sm:py-4 px-4 pl-11 rounded-2xl focus:border-blue-500 
                                transition-all duration-300 text-sm sm:text-base"
                                />
                                <button type="button" 
                                disabled={loading}
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500
                                cursor-pointer transition-all duration-300"
                                >
                                    {showPassword ? (
                                        <EyeOff size={20}/>
                                    ) : (
                                        <Eye size={20}/>
                                    )}
                                </button>
                            </div>
                        </div>
                        <button 
                        type="submit"
                        disabled={loading || 
                            !name.trim() ||
                            !email.trim() ||
                            !password.trim() 
                        }
                        className="w-full bg-blue-500 hover:bg-blue-600 px-5 py-3 shadow-md
                        text-white text-sm font-medium rounded-2xl cursor-pointer disabled:cursor-not-allowed transition-all duration-300"
                        >
                            {loading ? 'Creating...' : 'Create Account'}
                        </button>
                    </form>
                    <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
                        Already have an account?{' '}
                        <Link to= '/signin' 
                        className="text-blue-600 hover:text-blue-700 font-semibold transition-all duration-300"
                        >
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    )
};

export default SignUp;
