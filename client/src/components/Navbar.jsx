import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';

function Navbar({ onToggleSidebar, isLoggedIn }) {
    return (
        <nav className="flex justify-between items-center px-[5%] py-4 bg-white/70 backdrop-blur-2xl saturate-150 fixed top-0 w-full z-[1000] border-b border-purple-secondary/80 shadow-sm">
            <div className="flex items-center gap-4">
                {isLoggedIn && (
                    <button
                        onClick={onToggleSidebar}
                        className="p-2 hover:bg-purple-light rounded-xl transition-colors hidden lg:flex items-center justify-center text-purple-accent"
                    >
                        <Menu size={24} />
                    </button>
                )}
                <Link to={isLoggedIn ? "/dashboard" : "/"} className="flex items-center gap-2 group">
                    <img src="/snapspend-logo.svg" alt="SnapSpend Logo" className="w-9 h-9 transition-transform group-hover:scale-110" />
                    <span className="text-2xl font-black bg-gradient-to-r from-purple-muted to-purple-sub bg-clip-text text-transparent tracking-tighter">
                        SnapSpend
                    </span>
                </Link>
            </div>
            <ul className="flex items-center list-none gap-8">
                <li>
                    <Link to="/" className="text-purple-sub font-medium transition-colors hover:text-purple-accent">
                        Home
                    </Link>
                </li>
                {!isLoggedIn && (
                    <>
                        <li>
                            <Link to="/login" className="text-purple-sub font-medium transition-colors hover:text-purple-accent">
                                Login
                            </Link>
                        </li>
                        <li>
                            <Link to="/register" className="bg-purple-accent text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-md shadow-purple-accent/10 hover:bg-purple-sub hover:-translate-y-0.5">
                                Register
                            </Link>
                        </li>
                    </>
                )}
            </ul>
        </nav>
    );
}

export default Navbar;
