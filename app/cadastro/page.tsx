'use client';
import { useState, type FormEvent} from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CadastroPage() {
    const [formData, setFormData] = useState({
        nome_cliente: '', 
        email_cliente:'', 
        categoria: '',
        senha: ''
    });
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setStatus('Processando...');

        try {
            const response = await fetch('/api/cadastro', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setStatus('Cadastro realizado com sucesso! Redirecionando...');
                setFormData({nome_cliente: '', email_cliente: '', categoria: '', senha: ''});
                setTimeout(() => router.push('/login'), 2000);
            } else {
                setStatus(`Erro: ${data.error || 'Falha no cadastro'}`);
                setLoading(false);
            }
        } catch (error) {
            setStatus('Erro de conexão ao cadastrar');
            setLoading(false);
        }
    };

    return (
        <>
            {/* NAVBAR */}
            <nav className="fixed top-0 w-full bg-gradient-to-r from-[#050b16] to-[#0f172a] border-b border-[#ff5722] z-50 px-6 py-4">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#ff5722] flex items-center justify-center text-white font-bold text-lg">
                            C
                        </div>
                        <span className="text-white font-bold text-lg">Coral Food Seafood & More</span>
                    </div>
                    
                </div>
            </nav>

            <main className="min-h-screen bg-gradient-to-br from-[#050b16] via-[#0f172a] to-[#050b16] flex items-center justify-center p-4 pt-24">
                <div className="w-full max-w-md">
                    {/* CARD PRINCIPAL */}
                    <div className="bg-[#0f172a] border border-[#00bcd4] rounded-2xl p-8 shadow-2xl">
                        {/* HEADER */}
                        <div className="mb-8 text-center">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#00bcd4] to-[#008ba3] flex items-center justify-center mx-auto mb-4">
                                <span className="text-white font-bold text-2xl">+</span>
                            </div>
                            <h2 className="text-3xl font-bold text-white mb-2">Cadastro</h2>
                            <p className="text-gray-400 text-sm">Crie sua conta CoralFood</p>
                            <div className="w-12 h-1 bg-gradient-to-r from-[#00bcd4] to-[#ff5722] mx-auto mt-4"></div>
                        </div>
                        
                        {/* FORM */}
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Nome Completo:</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Seu nome completo"
                                    className="w-full p-3 bg-[#1a2a3a] border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-[#00bcd4] focus:ring-2 focus:ring-[#00bcd4]/20 outline-none transition"
                                    value={formData.nome_cliente}
                                    onChange={(e) => setFormData({...formData, nome_cliente: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">E-mail:</label>
                                <input
                                    type="email"
                                    required
                                    placeholder="seu-email@exemplo.com"
                                    className="w-full p-3 bg-[#1a2a3a] border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-[#00bcd4] focus:ring-2 focus:ring-[#00bcd4]/20 outline-none transition"
                                    value={formData.email_cliente}
                                    onChange={(e) => setFormData({...formData, email_cliente: e.target.value})}
                                />
                            </div>
                            <div>
                                <label >
                                    <span className="block text-sm font-medium text-gray-300 mb-2">categoria:</span>
                                </label>
                                <select
                                    required
                                    className="w-full p-3 bg-[#1a2a3a] border border-gray-600 rounded-lg text-white focus:border-[#00bcd4] focus:ring-2 focus:ring-[#00bcd4]/20 outline-none transition"
                                    value={formData.categoria}
                                    onChange={(e) => setFormData({...formData, categoria: e.target.value})}
                                >
                                    <option value="" disabled>Selecione a categoria</option>
                                    <option value="cliente">Cliente</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Senha:</label>
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full p-3 bg-[#1a2a3a] border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-[#00bcd4] focus:ring-2 focus:ring-[#00bcd4]/20 outline-none transition"
                                    value={formData.senha}
                                    onChange={(e) => setFormData({...formData, senha: e.target.value})}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-gradient-to-r from-[#00bcd4] to-[#008ba3] text-white p-3 rounded-lg font-bold text-lg hover:from-[#008ba3] hover:to-[#006b80] transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                            >
                                {loading ? '⏳ Cadastrando...' : '✓ Criar Conta'}
                            </button>
                        </form>

                        {/* STATUS MESSAGE */}
                        {status && (
                            <div className={`mt-6 p-4 rounded-lg border font-medium text-center transition ${
                                status.includes('sucesso') 
                                    ? 'bg-[#00bcd4]/20 border-[#00bcd4] text-[#00bcd4]' 
                                    : 'bg-red-600/20 border-red-600 text-red-400'
                            }`}>
                                {status}
                            </div>
                        )}

                        {/* FOOTER */}
                        <div className="mt-8 pt-6 border-t border-gray-700 text-center">
                            <p className="text-gray-500 text-sm">
                                Já tem conta? <Link href="/login" className="text-[#00bcd4] hover:text-[#ff5722] transition font-medium">Faça Login</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
