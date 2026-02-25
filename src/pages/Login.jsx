import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import jotishLogo from '../assets/jotish-image.png';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setIsLoading(true);

        setTimeout(() => {
            if (username === 'testuser' && password === 'Test123') {
                localStorage.setItem('isAuthenticated', 'true');
                toast.success('Welcome to the portal');
                navigate('/list');
            } else {
                toast.error('Invalid username or password');
                setIsLoading(false);
            }
        }, 600);
    };

    return (
        <div className="flex flex-col justify-center min-h-screen py-12 bg-slate-50 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">

                <div className="flex justify-center mb-4">
                    <div className="relative flex items-center justify-center overflow-hidden transition-transform duration-300 bg-white border-4 border-white rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:scale-105 w-28 h-28">
                        <img
                            src={jotishLogo}
                            alt="Jotish Logo"
                            className="object-cover w-full h-full scale-[1.12] -translate-x-[6px]"
                        />
                    </div>
                </div>

                <h2 className="mt-2 text-3xl font-extrabold text-center tracking-tight text-slate-900">
                    Sign in to Jotish
                </h2>
                <p className="mt-2 text-sm font-medium text-center text-slate-500">
                    India's Best Astrology App
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="px-4 py-8 bg-white border shadow-xl border-slate-100 sm:rounded-2xl sm:px-10 shadow-slate-200/50">
                    <form className="space-y-6" onSubmit={handleLogin}>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700">
                                Username
                            </label>
                            <div className="mt-2">
                                <input
                                    type="text"
                                    required
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="block w-full px-4 py-3 transition-all border appearance-none text-slate-900 border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent sm:text-sm"
                                    placeholder="Enter your username"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700">
                                Password
                            </label>
                            <div className="mt-2">
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full px-4 py-3 transition-all border appearance-none text-slate-900 border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent sm:text-sm"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input id="remember-me" name="remember-me" type="checkbox" className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer" />
                                <label htmlFor="remember-me" className="block ml-2 text-sm text-slate-600">
                                    Remember me
                                </label>
                            </div>
                            <div className="text-sm">
                                <a href="#" className="font-semibold text-indigo-600 transition-colors hover:text-indigo-500 cursor-pointer">
                                    Forgot password?
                                </a>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex justify-center w-full px-4 py-3.5 text-sm font-bold text-white transition-all border border-transparent rounded-xl shadow-sm bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                            >
                                {isLoading ? (
                                    <div className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
                                ) : (
                                    'Sign In'
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}