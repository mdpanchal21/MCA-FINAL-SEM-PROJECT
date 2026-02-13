import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    PlusCircle,
    History,
    Utensils,
    ShoppingBag,
    Car,
    FileText,
    Film,
    Hospital,
    Banknote,
    Sparkles,
    PenLine,
    ArrowLeft
} from 'lucide-react';

const categoryIcons = {
    Food: Utensils,
    Shopping: ShoppingBag,
    Transport: Car,
    Bills: FileText,
    Entertainment: Film,
    Health: Hospital,
    Salary: Banknote,
    Other: Sparkles
};

function Dashboard() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        type: 'expense',
        amount: '',
        description: '',
        category: 'Food'
    });
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        getTransactions();
    }, []);

    const handleAddTransaction = async (e) => {
        e.preventDefault();
        const { type, amount, description, category } = formData;
        const token = localStorage.getItem("auth-token");

        try {
            const response = await fetch(
                `${import.meta.env.VITE_BASE_URL}/transaction/`,
                {
                    method: "POST",
                    headers: {
                        "Content-type": "application/json",
                        "Authorization": `Bearer ${token}`,
                    },
                    body: JSON.stringify({ type, amount, description, category }),
                });

            const data = await response.json();
            if (response.ok) {
                getTransactions();
                setFormData({
                    type: 'expense',
                    amount: '',
                    description: '',
                    category: 'Food'
                });
            } else {
                alert(data.message || "Something went wrong");
            }
        } catch (error) {
            console.error("Transaction Error:", error);
            alert("Connection error. Please try again.");
        }
    };

    const getTransactions = async () => {
        const token = localStorage.getItem("auth-token");
        try {
            const response = await fetch(
                `${import.meta.env.VITE_BASE_URL}/transaction/`,
                {
                    method: "GET",
                    headers: {
                        "Content-type": "application/json",
                        "Authorization": `Bearer ${token}`,
                    },
                });

            const data = await response.json();
            if (response.ok) {
                setTransactions(data.data || []);
            } else {
                console.error(data.message || "Failed to fetch transactions");
            }
        } catch (error) {
            console.error("Transaction Error:", error);
        }
    }

    return (
        <div className="w-full max-w-6xl mx-auto px-6 py-8 space-y-8">
            <h1 className="text-2xl font-black text-purple-text tracking-tight border-b border-purple-secondary pb-4">
                Financial Dashboard
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-5 bg-white p-8 rounded-[32px] border border-purple-secondary shadow-purple-md h-fit">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 bg-purple-accent/10 rounded-xl flex items-center justify-center text-purple-accent">
                            <PenLine size={24} />
                        </div>
                        <h2 className="text-xl font-bold text-purple-text">Add New Transaction</h2>
                    </div>

                    <form onSubmit={handleAddTransaction} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-purple-sub ml-1">Transaction Type</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, type: 'income' })}
                                    className={`py-3 rounded-2xl font-bold transition-all border ${formData.type === 'income' ? 'bg-green-500 text-white border-green-500 shadow-lg shadow-green-500/20' : 'bg-white text-purple-sub border-purple-secondary hover:border-green-500'}`}
                                >
                                    Income
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, type: 'expense' })}
                                    className={`py-3 rounded-2xl font-bold transition-all border ${formData.type === 'expense' ? 'bg-purple-accent text-white border-purple-accent shadow-lg shadow-purple-accent/20' : 'bg-white text-purple-sub border-purple-secondary hover:border-purple-accent'}`}
                                >
                                    Expense
                                </button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-purple-sub ml-1">Amount (₹)</label>
                            <input
                                type="number"
                                placeholder="0.00"
                                value={formData.amount}
                                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                className="w-full bg-purple-light border border-purple-tertiary rounded-2xl px-5 py-4 text-purple-text font-semibold placeholder:text-purple-muted focus:outline-none focus:ring-2 focus:ring-purple-accent transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-purple-sub ml-1">Category</label>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                className="w-full bg-purple-light border border-purple-tertiary rounded-2xl px-5 py-4 text-purple-text font-semibold focus:outline-none focus:ring-2 focus:ring-purple-accent appearance-none transition-all cursor-pointer"
                            >
                                <option value="Food">Food & Drinks</option>
                                <option value="Shopping">Shopping</option>
                                <option value="Transport">Transport</option>
                                <option value="Bills">Bills & Utilities</option>
                                <option value="Entertainment">Entertainment</option>
                                <option value="Health">Health</option>
                                <option value="Salary">Salary/Income</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-purple-sub ml-1">Description</label>
                            <input
                                type="text"
                                placeholder="What was this for?"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full bg-purple-light border border-purple-tertiary rounded-2xl px-5 py-4 text-purple-text font-semibold placeholder:text-purple-muted focus:outline-none focus:ring-2 focus:ring-purple-accent transition-all"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-purple-accent text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-purple-accent/20 hover:bg-purple-sub transition-all flex items-center justify-center gap-2 mt-4 hover:-translate-y-1"
                        >
                            <PlusCircle size={22} />
                            <span>Add Transaction</span>
                        </button>
                    </form>
                </div>

                <div className="lg:col-span-7 space-y-8">
                    <div className="bg-white p-8 rounded-[32px] border border-purple-secondary shadow-purple-md overflow-hidden">
                        <div className="flex items-center gap-2 mb-8 px-2">
                            <History size={20} className="text-purple-accent" />
                            <h2 className="text-xl font-bold text-purple-text">Recent Transactions</h2>
                        </div>

                        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                            {transactions.length > 0 ? (
                                <>
                                    {transactions.slice(0, 4).map((t, i) => {
                                        const Icon = categoryIcons[t.category] || Sparkles;
                                        return (
                                            <div key={t._id || i} className="flex items-center justify-between p-5 rounded-2xl border border-purple-secondary hover:border-purple-accent hover:bg-purple-light/50 transition-all cursor-pointer group">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${t.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-purple-secondary text-purple-accent'}`}>
                                                        <Icon size={20} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-purple-text">
                                                            {t.description || 'No description'}
                                                        </p>
                                                        <p className="text-sm text-purple-sub">
                                                            {t.category} • {new Date(t.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className={`text-lg font-black ${t.type === 'income' ? 'text-green-500' : 'text-purple-text'}`}>
                                                    {t.type === 'income' ? '+' : '-'}₹{t.amount}
                                                </div>
                                            </div>
                                        );
                                    })}

                                    {transactions.length > 4 && (
                                        <button
                                            onClick={() => navigate('/transactions')}
                                            className="w-full mt-4 py-4 border-2 border-dashed border-purple-secondary rounded-2xl text-purple-accent font-bold hover:bg-purple-light hover:border-purple-accent hover:border-solid transition-all flex items-center justify-center gap-2"
                                        >
                                            View All Transactions <ArrowLeft size={16} className="rotate-180" />
                                        </button>
                                    )}
                                </>
                            ) : (
                                <div className="py-10 text-center border-2 border-dashed border-purple-secondary rounded-3xl mt-4">
                                    <p className="text-purple-muted font-medium italic">Your daily summary will appear here...</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;