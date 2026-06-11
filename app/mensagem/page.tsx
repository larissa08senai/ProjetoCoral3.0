'use client';
import { useState, type FormEvent } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    nome_cliente: '',
    email_cliente: '',
    assunto: '',
    mensagem: ''
  });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('Enviando...');

    try {
      const response = await fetch('/api/mensagem', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('Sucesso!!! Contato cadastrado no Banco de dados.');
        setFormData({ nome_cliente: '', email_cliente: '', assunto: '', mensagem: '' });
      } else {
        setStatus(`Erro: ${data.error}`);
      }
    } catch (error) {
      setStatus('Erro de conexão com o servidor.');
    }
  };

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center bg-[#050b16] text-white overflow-x-hidden">
      
      {/* Navbar */}
      <div className="absolute inset-x-0 top-0 z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#ff5722]/15 text-[#ffb097] shadow-[0_10px_30px_rgba(255,87,34,0.2)]">
            <span className="text-lg font-bold">C</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#94a3b8]">Coral Food</p>
            <p className="text-sm font-semibold text-white">Seafood & More</p>
          </div>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-semibold uppercase tracking-[0.2em] text-white sm:flex">
          <a href="/" className="transition hover:text-[#ffb097]">Início</a>
          <a href="/menu" className="transition hover:text-[#ffb097]">Menu</a>
          <a href="/sobre" className="transition hover:text-[#ffb097]">Sobre</a>
          <a href="/mensagem" className="text-[#ff5722]">Contato</a>
          <a href="/login" className="transition hover:text-[#ffb097]">Login</a>
        </nav>
        <a href="/reservas" className="rounded-full bg-[#ff5722] px-5 py-3 text-sm font-semibold uppercase text-white shadow-[0_12px_30px_rgba(255,87,34,0.25)] transition hover:bg-[#e64a19]">
          Reservar Mesa
        </a>
      </div>

      {/* Conteúdo Principal */}
      <div className="relative flex min-h-screen w-full max-w-5xl items-center justify-center px-6 py-28 lg:py-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,87,34,0.16),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(0,188,212,0.14),_transparent_28%)]" />
        
        <div className="relative z-10 grid w-full gap-10 items-center lg:grid-cols-2">
          
          {/* Card da Esquerda (Contacto) - AJUSTADO padding e min-w-0 */}
          <div className="w-full min-w-0 rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:p-10 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.35em] text-[#ffb097]">Fale connosco</p>
            <h1 className="mt-6 text-4xl font-bold text-white sm:text-5xl break-words">Contacto</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#cbd5e1] break-words">
              Tem alguma questão ou deseja reservar mesa? Estamos à sua disposição.
            </p>
            
            {/* Sub-card interno - AJUSTADO padding e break-words */}
            <div className="mt-10 rounded-[2rem] border border-white/10 bg-[#0a1726]/80 p-5 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#94a3b8] break-words">Estamos prontos para ajudar</p>
              <p className="mt-4 text-sm leading-6 text-[#cbd5e1] break-words whitespace-normal">
                Envie-nos uma mensagem com sua dúvida ou reserva e receberá uma resposta o mais rápido possível.
              </p>
            </div>
          </div>

          {/* Card da Direita (Formulário) - AJUSTADO padding e min-w-0 */}
          <div className="w-full min-w-0 rounded-[2rem] border border-white/10 bg-[#0b172a]/95 p-6 sm:p-10 shadow-[0_40px_120px_rgba(0,0,0,0.35)]">
            <h2 className="text-3xl font-semibold text-white break-words">Envie a sua Mensagem</h2>
            <p className="mt-2 text-sm text-[#94a3b8] break-words">Preencha os campos abaixo e entraremos em contacto.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#cbd5e1]">Nome</label>
                <input
                  type="text"
                  required
                  className="w-full rounded-3xl border border-white/10 bg-[#07101d] px-4 py-3 text-white outline-none transition focus:border-[#ff5722] focus:ring-2 focus:ring-[#ff5722]/20"
                  value={formData.nome_cliente}
                  onChange={(e) => setFormData({ ...formData, nome_cliente: e.target.value })}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#cbd5e1]">Email</label>
                <input
                  type="email"
                  required
                  className="w-full rounded-3xl border border-white/10 bg-[#07101d] px-4 py-3 text-white outline-none transition focus:border-[#ff5722] focus:ring-2 focus:ring-[#ff5722]/20"
                  value={formData.email_cliente}
                  onChange={(e) => setFormData({ ...formData, email_cliente: e.target.value })}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#cbd5e1]">Assunto</label>
                <input
                  type="text"
                  required
                  className="w-full rounded-3xl border border-white/10 bg-[#07101d] px-4 py-3 text-white outline-none transition focus:border-[#ff5722] focus:ring-2 focus:ring-[#ff5722]/20"
                  value={formData.assunto}
                  onChange={(e) => setFormData({ ...formData, assunto: e.target.value })}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#cbd5e1]">Mensagem</label>
                <textarea
                  className="min-h-[160px] w-full rounded-3xl border border-white/10 bg-[#07101d] px-4 py-3 text-white outline-none transition focus:border-[#ff5722] focus:ring-2 focus:ring-[#ff5722]/20"
                  rows={5}
                  value={formData.mensagem}
                  onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#ff5722] px-6 py-3 text-sm font-semibold uppercase text-white transition hover:bg-[#e64a19]"
              >
                Enviar Mensagem
              </button>

              <button
                type="button"
                onClick={() => window.location.href = '/login'}
                className="w-full rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#ff5722] hover:bg-[#ff5722]/10"
              >
                Voltar
              </button>
            </form>

            {status && (
              <p className="mt-5 rounded-3xl bg-white/5 px-4 py-3 text-center text-sm text-[#a5f3fc]">
                {status}
              </p>
            )}
          </div>

        </div>
      </div>
    </main>
  );
}