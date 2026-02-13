import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Mail, Lock, ArrowLeft, LogIn } from 'lucide-react';

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handlelogin = async () => {
        const response = await fetch(
            `${import.meta.env.VITE_BASE_URL}/auth/login/`,
            {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify({ email, password }),
            });

        const data = await response.json();
        alert(data.message);
        if (data.token) {
            localStorage.setItem("auth-token", data.token);
            navigate('/dashboard');
        }
    }

    return (
        <div className="w-full max-w-[440px] bg-white p-10 rounded-[32px] border border-purple-secondary shadow-purple-lg relative">
            <h1 className="text-4xl font-black text-center mb-2 text-purple-text tracking-tight">Login</h1>
            <p className="text-center text-purple-sub mb-8 font-medium">Welcome back! Please login to your account.</p>
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-purple-sub ml-1 flex items-center gap-2">
                        <Mail size={16} /> Email Address
                    </label>
                    <input
                        className="px-4 py-3 bg-purple-light border border-purple-secondary rounded-xl text-purple-text placeholder:text-purple-muted/50 focus:outline-none focus:border-purple-accent focus:bg-white focus:ring-4 focus:ring-purple-accent/5 transition-all"
                        type="email"
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-purple-sub ml-1 flex items-center gap-2">
                        <Lock size={16} /> Password
                    </label>
                    <input
                        className="px-4 py-3 bg-purple-light border border-purple-secondary rounded-xl text-purple-text placeholder:text-purple-muted/50 focus:outline-none focus:border-purple-accent focus:bg-white focus:ring-4 focus:ring-purple-accent/5 transition-all"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button
                    className="mt-4 py-4 bg-purple-accent text-white rounded-xl font-bold flex justify-center items-center gap-2 shadow-lg shadow-purple-accent/20 transition-all hover:bg-purple-sub hover:shadow-purple-accent/30 hover:-translate-y-0.5 active:translate-y-0"
                    onClick={handlelogin}
                >
                    <LogIn size={20} />
                    Sign In
                </button>
            </form>
            <button
                onClick={() => navigate('/')}
                className="w-full mt-6 text-purple-muted font-bold text-sm transition-colors hover:text-purple-accent hover:underline decoration-2 flex items-center justify-center gap-2"
            >
                <ArrowLeft size={16} />
                Back to Home
            </button>
        </div>
    );
}

export default Login;