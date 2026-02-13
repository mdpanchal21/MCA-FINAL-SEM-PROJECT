import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    ReceiptText,
    BarChart3,
    Settings,
    LifeBuoy,
    LogOut
} from 'lucide-react';

function Sidebar({ isCollapsed, setIsCollapsed }) {
    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Transactions', path: '/transactions', icon: ReceiptText },
        { name: 'Analytics', path: '#', icon: BarChart3 },
        { name: 'Settings', path: '#', icon: Settings },
    ];

    const handleLogout = () => {
        if (window.confirm("Are you sure you want to logout?")) {
            localStorage.removeItem("auth-token");
            navigate('/login');
        }
    };

    return (
        <aside
            className={`fixed left-6 top-24 bg-white rounded-[32px] border border-purple-secondary shadow-purple-md flex flex-col justify-between hidden lg:flex transition-all duration-300 z-50 ${isCollapsed ? 'w-24 p-4' : 'w-64 p-6'
                }`}
            style={{ height: 'calc(100vh - 120px)' }}
        >
            <div className="space-y-8 overflow-hidden">
                <div className={isCollapsed ? 'px-0' : 'px-4'}>
                    {!isCollapsed && (
                        <p className="text-[10px] font-black text-purple-muted uppercase tracking-[0.2em] mb-6 whitespace-nowrap">Main Menu</p>
                    )}
                    <nav className="space-y-2">
                        {menuItems.map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`flex items-center gap-4 rounded-2xl font-bold transition-all whitespace-nowrap ${isCollapsed ? 'justify-center p-3.5' : 'px-4 py-3.5'
                                    } ${location.pathname === item.path
                                        ? 'bg-purple-accent text-white shadow-lg shadow-purple-accent/20'
                                        : 'text-purple-sub hover:bg-purple-light hover:text-purple-accent'
                                    }`}
                                title={isCollapsed ? item.name : ''}
                            >
                                <item.icon size={22} strokeWidth={2.5} />
                                {!isCollapsed && <span>{item.name}</span>}
                                {!isCollapsed && location.pathname === item.path && (
                                    <span className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></span>
                                )}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className={isCollapsed ? 'px-0' : 'px-4'}>
                    {!isCollapsed && (
                        <p className="text-[10px] font-black text-purple-muted uppercase tracking-[0.2em] mb-6 whitespace-nowrap">Support</p>
                    )}
                    <nav className="space-y-2">
                        <Link
                            to="#"
                            className={`flex items-center gap-4 rounded-2xl font-bold text-purple-sub hover:bg-purple-light hover:text-purple-accent transition-all whitespace-nowrap ${isCollapsed ? 'justify-center p-3.5' : 'px-4 py-3.5'
                                }`}
                            title={isCollapsed ? 'Help Center' : ''}
                        >
                            <LifeBuoy size={22} strokeWidth={2.5} />
                            {!isCollapsed && <span>Help Center</span>}
                        </Link>
                    </nav>
                </div>
            </div>

            <div className={`pt-6 border-t border-purple-secondary ${isCollapsed ? 'px-0' : 'px-4'}`}>
                <button
                    onClick={handleLogout}
                    className={`w-full flex items-center gap-4 rounded-2xl font-bold text-red-500 hover:bg-red-50 hover:text-red-600 transition-all whitespace-nowrap ${isCollapsed ? 'justify-center p-3.5' : 'px-4 py-3.5'
                        }`}
                    title={isCollapsed ? 'Logout' : ''}
                >
                    <LogOut size={22} strokeWidth={2.5} />
                    {!isCollapsed && <span>Logout</span>}
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
