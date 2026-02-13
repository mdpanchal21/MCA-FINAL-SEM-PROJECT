function Home() {
    return (
        <div className="w-full overflow-x-hidden bg-purple-light">
            {/* 1. Hero Section */}
            <section className="min-h-[85vh] flex flex-col justify-center items-center text-center px-[8%] py-24 relative bg-[radial-gradient(circle_at_10%_20%,rgba(168,85,247,0.05)_0%,transparent_40%),radial-gradient(circle_at_90%_80%,rgba(217,70,239,0.05)_0%,transparent_40%)] after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-24 after:bg-gradient-to-t after:from-purple-light after:to-transparent">
                <div className="bg-purple-secondary text-purple-accent px-5 py-2 rounded-full text-sm font-semibold mb-8 border border-purple-tertiary">
                    AI-Powered Financial Assistant
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-purple-text leading-[1.1] mb-8 max-w-5xl tracking-tight">
                    Take Control of Every <span className="text-purple-accent">Rupee</span> with Smart OCR
                </h1>
                <p className="text-lg md:text-xl text-purple-sub max-w-3xl mb-12 leading-relaxed">
                    Transform your messy receipts into organized financial data. Our advanced OCR
                    technology reads your bills instantly, so you can focus on saving rather than typing.
                </p>
                <div className="flex gap-6">
                    <button className="bg-purple-accent text-white px-10 py-4 rounded-xl text-lg font-bold shadow-lg shadow-purple-accent/20 transition-all hover:bg-purple-sub hover:-translate-y-1">
                        Get Started Free
                    </button>
                    <button className="bg-white text-purple-text border border-purple-tertiary px-10 py-4 rounded-xl text-lg font-bold shadow-sm transition-all hover:bg-white hover:border-purple-accent hover:text-purple-accent hover:shadow-purple-md hover:-translate-y-1">
                        Watch Demo
                    </button>
                </div>
            </section>

            {/* 2. Stats Section */}
            <section className="grid grid-cols-1 md:grid-cols-4 gap-8 bg-white max-w-[90%] mx-auto -mt-16 px-12 py-16 rounded-[40px] border border-purple-secondary text-center relative z-10 shadow-purple-md">
                <div className="flex flex-col gap-2">
                    <h2 className="text-5xl font-black text-purple-accent">99%</h2>
                    <p className="text-purple-sub font-semibold">OCR Accuracy</p>
                </div>
                <div className="flex flex-col gap-2 border-t md:border-t-0 md:border-l border-purple-secondary pt-8 md:pt-0">
                    <h2 className="text-5xl font-black text-purple-accent">Instant</h2>
                    <p className="text-purple-sub font-semibold">Processing Time</p>
                </div>
                <div className="flex flex-col gap-2 border-t md:border-t-0 md:border-l border-purple-secondary pt-8 md:pt-0">
                    <h2 className="text-5xl font-black text-purple-accent">Zero</h2>
                    <p className="text-purple-sub font-semibold">Manual Entry</p>
                </div>
                <div className="flex flex-col gap-2 border-t md:border-t-0 md:border-l border-purple-secondary pt-8 md:pt-0">
                    <h2 className="text-5xl font-black text-purple-accent">Safe</h2>
                    <p className="text-purple-sub font-semibold">Data Encryption</p>
                </div>
            </section>

            {/* 3. How It Works */}
            <section className="px-[8%] py-32">
                <h2 className="text-4xl md:text-5xl font-black text-purple-text text-center mb-20 tracking-tight">How It Works</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {[
                        { num: '01', title: 'Upload Receipt', text: 'Simply take a photo or upload a PDF of your bill/invoice from your phone or computer.' },
                        { num: '02', title: 'AI Extraction', text: 'Our Optical Character Recognition (OCR) scans the image to find the date, amount, and merchant name.' },
                        { num: '03', title: 'Categorize', text: 'The system automatically tags it as Food, Transport, Utilities, or any custom category you choose.' },
                        { num: '04', title: 'Analyze', text: 'View beautiful charts and reports that show your spending trends and monthly summaries.' }
                    ].map((step, i) => (
                        <div key={i} className="group relative bg-white p-10 rounded-[32px] border border-purple-secondary shadow-sm transition-all duration-500 hover:shadow-purple-lg hover:-translate-y-2 hover:border-purple-accent">
                            <div className={`absolute top-2 right-6 text-7xl font-black opacity-[0.08] group-hover:opacity-[0.15] transition-opacity text-purple-muted`}>
                                {step.num}
                            </div>
                            <h3 className="text-2xl font-bold text-purple-text mb-4 relative z-10">{step.title}</h3>
                            <p className="text-purple-sub leading-relaxed relative z-10">{step.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Core Features */}
            <section className="bg-purple-secondary py-32 px-[8%] md:mx-[2.5%] md:rounded-[48px] flex flex-col lg:flex-row items-center gap-20">
                <div className="flex-1">
                    <h2 className="text-4xl md:text-5xl font-black text-purple-text mb-8 tracking-tight">Why Choose SnapSpend?</h2>
                    <p className="text-lg text-purple-sub mb-10 leading-relaxed">We built this project to solve the most annoying part of personal finance: the manual work.</p>
                    <ul className="space-y-6">
                        {[
                            { title: 'Smart Dashboards', desc: 'View your income vs. expense in real-time.' },
                            { title: 'Secure Storage', desc: 'Your data is encrypted and saved safely in the cloud.' },
                            { title: 'Budget Alerts', desc: 'Set limits for categories and get notified when you\'re close.' },
                            { title: 'Multi-Format Support', desc: 'Works with JPG, PNG, and PDF documents.' }
                        ].map((item, i) => (
                            <li key={i} className="flex flex-col">
                                <span className="text-purple-accent font-bold text-xl mb-1">{item.title}</span>
                                <span className="text-purple-sub text-lg">{item.desc}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="flex-1 w-full max-w-lg">
                    <div className="bg-white p-10 rounded-3xl border border-purple-secondary shadow-purple-lg">
                        <div className="font-bold text-xl mb-8 text-purple-text">Financial Summary</div>
                        <div className="space-y-6">
                            <div className="h-10 bg-purple-accent/10 rounded-lg flex items-center px-4 overflow-hidden relative">
                                <div className="absolute top-0 left-0 h-full bg-purple-accent" style={{ width: '80%' }}></div>
                                <span className="relative z-10 text-white font-medium text-sm">Income: ₹50,000</span>
                            </div>
                            <div className="h-10 bg-red-50 rounded-lg flex items-center px-4 overflow-hidden relative">
                                <div className="absolute top-0 left-0 h-full bg-red-400" style={{ width: '45%' }}></div>
                                <span className="relative z-10 text-white font-medium text-sm">Expense: ₹22,500</span>
                            </div>
                            <div className="bg-purple-light p-4 rounded-xl border border-purple-secondary mt-8">
                                <span className="text-purple-text font-bold">Savings: ₹27,500</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Use Cases */}
            <section className="px-[8%] py-32">
                <h2 className="text-4xl md:text-5xl font-black text-purple-text text-center mb-20 tracking-tight">Perfect For Everyone</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: 'Students', text: 'Manage your pocket money and college expenses effortlessly.' },
                        { title: 'Freelancers', text: 'Track business expenses and tax-deductible invoices easily.' },
                        { title: 'Small Businesses', text: 'Keep a digital record of all purchases without a physical drawer full of paper.' }
                    ].map((card, i) => (
                        <div key={i} className="p-12 bg-white rounded-[32px] border border-purple-secondary shadow-sm transition-all duration-500 hover:shadow-purple-lg hover:-translate-y-2 hover:border-purple-accent">
                            <h3 className="text-2xl font-bold text-purple-text mb-4">{card.title}</h3>
                            <p className="text-purple-sub leading-relaxed">{card.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 6. FAQ Section */}
            <section className="px-[8%] py-32 bg-white">
                <h2 className="text-4xl md:text-5xl font-black text-purple-text text-center mb-20 tracking-tight">Frequently Asked Questions</h2>
                <div className="max-w-3xl mx-auto space-y-12">
                    {[
                        { q: 'Is my financial data safe?', a: 'Yes, we use the latest encryption standards to ensure your data is only visible to you.' },
                        { q: 'Does it work with handwritten bills?', a: 'Our OCR is optimized for printed receipts, but it\'s constantly improving for clear handwriting!' }
                    ].map((item, i) => (
                        <div key={i} className="pb-8 border-b border-purple-secondary">
                            <h4 className="text-xl font-bold text-purple-text mb-4">{item.q}</h4>
                            <p className="text-purple-sub leading-relaxed">{item.a}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 7. Footer */}
            <footer className="px-[8%] py-24 bg-purple-secondary border-t border-purple-tertiary">
                <div className="flex flex-col md:flex-row justify-between gap-16 mb-12">
                    <div className="max-w-xs">
                        <div className="flex items-center gap-2 mb-4">
                            <img src="/snapspend-logo.svg" alt="SnapSpend Logo" className="w-8 h-8" />
                            <h3 className="text-2xl font-black text-purple-text">SnapSpend</h3>
                        </div>
                        <p className="text-purple-sub">Simplifying financial management through technology.</p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold text-purple-text mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Privacy Policy', 'Terms of Service', 'Contact Support'].map((link, i) => (
                                <li key={i} className="text-purple-sub hover:text-purple-accent cursor-pointer transition-colors font-medium text-sm list-none">
                                    {link}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="pt-12 border-t border-purple-tertiary text-center text-purple-muted font-medium text-sm">
                    &copy; 2026 SnapSpend Project. Built for Final Year Semester.
                </div>
            </footer>
        </div>
    );
}

export default Home;