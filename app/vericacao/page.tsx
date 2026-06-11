'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [email_cliente, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      // Faz a requisição HTTP POST para a rota da API interna
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email_cliente, senha }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('Sucesso! Redirecionando...');
        
        // Salva uma sessão no navegador do usuário
        localStorage.setItem('user_session', JSON.stringify(data.user));
        
        if (data.user.categoria === 'admin') {
          // Redireciona para o painel administrativo
          router.push('/vericacao/admin');
        }else {
          router.push('/');
        }
      } else {
        setStatus(`Erro: ${data.error || 'Credenciais inválidas'}`);
      }
    } catch (error) {
      setStatus('Erro de conexão com o servidor.');
    } finally {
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
          <div className="bg-[#0f172a] border border-[#ff5722] rounded-2xl p-8 shadow-2xl">
            {/* HEADER */}
            <div className="mb-8 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#ff5722] to-[#e64a19] flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">C</span>
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">CoralFood</h2>
              <p className="text-gray-400 text-sm">Acesso ao Painel Administrativo</p>
              <div className="w-12 h-1 bg-gradient-to-r from-[#ff5722] to-[#00bcd4] mx-auto mt-4"></div>
            </div>
            
            {/* FORM */}
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">E-mail:</label>
                <input 
                  required 
                  placeholder="seu-email@exemplo.com"
                  className="w-full p-3 bg-[#1a2a3a] border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-[#00bcd4] focus:ring-2 focus:ring-[#00bcd4]/20 outline-none transition" 
                  value={email_cliente}
                  onChange={(e) => setEmail(e.target.value)} 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Senha:</label>
                <input 
                  type="password" 
                  required 
                  placeholder="••••••••"
                  className="w-full p-3 bg-[#1a2a3a] border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-[#00bcd4] focus:ring-2 focus:ring-[#00bcd4]/20 outline-none transition" 
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)} 
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#ff5722] to-[#e64a19] text-white p-3 rounded-lg font-bold text-lg hover:from-[#e64a19] hover:to-[#d43a0a] transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed mt-6"
              >
                {loading ? '⏳ Validando...' : 'Entrar'}
              </button>
              <button
                type="button"
                onClick={() => router.push('/cadastro')}
                className="w-full bg-gradient-to-r from-[#00bcd4] to-[#008ba3] text-white p-3 rounded-lg font-bold text-lg hover:from-[#008ba3] hover:to-[#006b80] transition shadow-lg mt-4"
              >
                Criar Conta
              </button>
            </form>

            {/* STATUS MESSAGE */}
            {status && (
              <div className={`mt-6 p-4 rounded-lg border font-medium text-center transition ${
                status.startsWith('Sucesso') 
                  ? 'bg-[#00bcd4]/20 border-[#00bcd4] text-[#00bcd4]' 
                  : 'bg-red-600/20 border-red-600 text-red-400'
              }`}>
                {status}
              </div>
            )}

            {/* FOOTER */}
            <div className="mt-8 pt-6 border-t border-gray-700 text-center">
              <p className="text-gray-500 text-sm">
                Voltando ao site? <Link href="/" className="text-[#00bcd4] hover:text-[#ff5722] transition font-medium">Ir para Início</Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}