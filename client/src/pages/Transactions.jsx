import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Pencil,
    Trash2,
    Utensils,
    ShoppingBag,
    Car,
    FileText,
    Film,
    Hospital,
    Banknote,
    Sparkles,
    CheckCircle2,
    X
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

function AllTransaction() {
    const navigate = useNavigate();
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({});

    useEffect(() => {
        getTransactions();
    }, []);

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
        } finally {
            setLoading(false);
        }
    };

    const handleEditTransaction = async (id) => {
        const token = localStorage.getItem("auth-token");
        try {
            const response = await fetch(
                `${import.meta.env.VITE_BASE_URL}/transaction/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-type": "application/json",
                        "Authorization": `Bearer ${token}`,
                    },
                    body: JSON.stringify(editData)
                }
            );
            const data = await response.json();
            if (response.ok) {
                setEditingId(null);
                getTransactions();
                alert("Transaction updated!");
            } else {
                alert(data.message || "Update failed");
            }
        } catch (error) {
            console.error("Edit Error:", error);
        }
    }

    const handleDeleteTransaction = async (id) => {
        if (!window.confirm("Are you sure you want to delete this?")) return;

        const token = localStorage.getItem("auth-token");
        try {
            const response = await fetch(
                `${import.meta.env.VITE_BASE_URL}/transaction/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                    },
                }
            );
            if (response.ok) {
                getTransactions();
            } else {
                alert("Delete failed");
            }
        } catch (error) {
            console.error("Delete Error:", error);
        }
    }

    return (
        <div className="w-full max-w-5xl mx-auto px-6 py-10 space-y-8">
            <div className="flex justify-between items-center border-b border-purple-secondary pb-6">
                <div>
                    <h1 className="text-3xl font-black text-purple-text tracking-tight">All Transactions</h1>
                    <p className="text-purple-sub font-medium">A complete history of your financial activity.</p>
                </div>

                <div className="hidden md:flex gap-6">
                    <div className="bg-white p-4 rounded-2xl border border-purple-secondary shadow-sm">
                        <p className="text-xs font-bold text-purple-muted uppercase tracking-wider">Total Records</p>
                        <p className="text-xl font-black text-purple-text">{transactions.length}</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-[32px] border border-purple-secondary shadow-purple-md overflow-hidden">
                <div className="p-8">
                    {loading ? (
                        <div className="py-20 text-center">
                            <div className="animate-spin w-10 h-10 border-4 border-purple-accent border-t-transparent rounded-full mx-auto mb-4"></div>
                            <p className="text-purple-sub font-medium">Loading your transactions...</p>
                        </div>
                    ) : transactions.length > 0 ? (
                        <div className="space-y-4">
                            {transactions.map((t, i) => {
                                const Icon = categoryIcons[t.category] || Sparkles;
                                return (
                                    <div key={t._id || i} className="group p-6 rounded-2xl border border-purple-secondary hover:border-purple-accent bg-white transition-all shadow-sm hover:shadow-md">
                                        {editingId === t._id ? (
                                            <div className="space-y-4">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <input
                                                        className="px-4 py-3 border border-purple-secondary rounded-xl focus:ring-2 focus:ring-purple-accent outline-none"
                                                        value={editData.description}
                                                        onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                                                        placeholder="Description"
                                                    />
                                                    <input
                                                        className="px-4 py-3 border border-purple-secondary rounded-xl focus:ring-2 focus:ring-purple-accent outline-none"
                                                        type="number"
                                                        value={editData.amount}
                                                        onChange={(e) => setEditData({ ...editData, amount: e.target.value })}
                                                        placeholder="Amount"
                                                    />
                                                </div>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleEditTransaction(t._id)}
                                                        className="bg-green-500 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-green-600 transition-colors"
                                                    >
                                                        <CheckCircle2 size={18} /> Save
                                                    </button>
                                                    <button
                                                        onClick={() => setEditingId(null)}
                                                        className="bg-gray-100 text-gray-500 px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-200 transition-colors"
                                                    >
                                                        <X size={18} /> Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-5">
                                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${t.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-purple-secondary text-purple-accent'}`}>
                                                        <Icon size={24} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-lg text-purple-text mb-0.5">{t.description || 'No description'}</p>
                                                        <div className="flex items-center gap-3">
                                                            <span className="px-3 py-1 bg-purple-light text-purple-accent text-xs font-bold rounded-full uppercase">{t.category}</span>
                                                            <span className="text-sm text-purple-muted font-medium">{new Date(t.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-8">
                                                    <div className="text-right">
                                                        <div className={`text-xl font-black ${t.type === 'income' ? 'text-green-500' : 'text-purple-text'}`}>
                                                            {t.type === 'income' ? '+' : '-'}₹{t.amount?.toLocaleString('en-IN')}
                                                        </div>
                                                        <div className="flex gap-3 justify-end mt-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button
                                                                onClick={() => {
                                                                    setEditingId(t._id);
                                                                    setEditData(t);
                                                                }}
                                                                className="p-2 text-purple-accent hover:bg-purple-light rounded-lg transition-colors"
                                                                title="Edit"
                                                            >
                                                                <Pencil size={18} />
                                                            </button>
                                                            <button
                                                                onClick={() => handleDeleteTransaction(t._id)}
                                                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                                title="Delete"
                                                            >
                                                                <Trash2 size={18} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="py-24 text-center">
                            <h3 className="text-xl font-bold text-purple-text mb-2">No transactions found</h3>
                            <p className="text-purple-sub max-w-xs mx-auto mb-8">You haven't added any transactions yet.</p>
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="bg-purple-accent text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-purple-accent/20 hover:bg-purple-sub transition-all"
                            >
                                Add First Transaction
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default AllTransaction;