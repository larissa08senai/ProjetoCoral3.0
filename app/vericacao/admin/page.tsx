'use client'
import { useState, useEffect } from "react";
import Link from "next/link";

export default function AdminPage(){
    const [mensagem, setMensagem]= useState([]);
    const [formData, setFormData]= useState({nome_cliente: '', email_cliente:'', assunto: '', mensagem: ''});
    const [editingId, setEditingId]= useState<number | null>(null);
    const [status, setStatus]= useState('');

    useEffect(() =>{
        fetchMensagem();
    }, []);

    const fetchMensagem = async () => {
        try {
            const response = await fetch('/api/mensagem');
            const data = await response.json();
            if (response.ok) {
                setMensagem(data);
            }else{
                setStatus('Erro ao carregar dados: $ {data.error}');
            }
        }catch (error){
            setStatus('Erro de conexão ao buscar registros');
        }
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setStatus('Processando...');

        const url = 'api/mensagem';
        const method = editingId ? 'PUT' : 'POST';

        const dadosParaEnviar = editingId ? {id: editingId, ...formData}: formData;

        try {
            const response = await fetch(url, {
                method: method,
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(dadosParaEnviar),
            });
            if (response.ok) {
                setStatus(editingId ? 'Registro atualizado com sucesso' : 'Novo registro adicionado!');
                setFormData({nome_cliente: '', email_cliente: '',  assunto: '', mensagem: ''});
                setEditingId(null);
                fetchMensagem();
            }else{
                const data = await response.json();
                setStatus('Erro de conexão ao salvar');
            }
        }catch(error){
            setStatus('Erro ao salvar');
        }
    };

    const handleEditClick = (mensagem: any) => {
        setEditingId(mensagem.id);
        setFormData({
            nome_cliente: mensagem.nome_cliente || '',
            email_cliente: mensagem.email_cliente || '',
            assunto: mensagem.assunto || '',
            mensagem: mensagem.mensagem || ''
        });
        setStatus(`Editado o registro #${mensagem.id}`);
    };

    const handleDelete = async (id: any) => {
        if (!confirm('Tem certeza que deseja excluir este contato')) return;

        try {
            const response = await fetch('/api/mensagem', {
                method: 'DELETE',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({id})
            });

            if (response.ok) {
                setStatus('Mensagem excluída com sucesso!');
                fetchMensagem();
                if (editingId === id) handleCancelEdit();
            } else {
                const data = await response.json();
                setStatus(`Erro de exclusão: ${data.error}`);
            }
        } catch (error) {
            setStatus('Erro de conexão');
        }
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setFormData({nome_cliente: '', email_cliente: '', assunto: '', mensagem: ''});
        setStatus('');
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
                    <div className="flex items-center gap-6">
                        <Link href="/" className="text-gray-300 hover:text-[#00bcd4] transition">Início</Link>
                        <Link href="/menu" className="text-gray-300 hover:text-[#00bcd4] transition">Menu</Link>
                        <Link href="/sobre" className="text-gray-300 hover:text-[#00bcd4] transition">Sobre</Link>
                        <Link href="/mensagem" className="text-gray-300 hover:text-[#00bcd4] transition">Contacto</Link>
                        <Link href="/login" className="text-gray-300 hover:text-[#00bcd4] transition">Login</Link>
                        <button className="px-6 py-2 bg-[#ff5722] text-white rounded-full hover:bg-[#e64a19] transition font-medium">
                            Reservar Mesa
                        </button>
                    </div>
                </div>
            </nav>

            <main className="min-h-screen bg-gradient-to-br from-[#050b16] via-[#0f172a] to-[#050b16] pt-28 px-6">
                <div className="max-w-6xl mx-auto">
                    {/* TITULO */}
                    <div className="mb-12">
                        <h1 className="text-4xl font-bold text-white mb-2">Painel Admin</h1>
                        <div className="w-16 h-1 bg-gradient-to-r from-[#ff5722] to-[#00bcd4]"></div>
                    </div>

                    {/* GRID COM FORM E LISTAGEM */}
                    <div className="grid grid-cols-3 gap-8 mb-8">
                        {/* FORMULARIO DE EDIÇÃO - Coluna Esquerda */}
                        <div className="col-span-1">
                            {editingId && (
                                <div className="bg-[#0f172a] border border-[#ff5722] p-6 rounded-lg">
                                    <h2 className="text-xl font-bold mb-4 text-[#ff5722]">Editar Registro #{editingId}</h2>
                                    <form onSubmit={handleSubmit} className="space-y-3">
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">Nome:</label>
                                            <input
                                                type="text"
                                                required 
                                                className="w-full p-2 bg-[#1a2a3a] border border-gray-600 rounded text-white focus:border-[#00bcd4] outline-none transition"
                                                value={formData.nome_cliente}
                                                onChange={(e) => setFormData({...formData, nome_cliente: e.target.value})}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">Email:</label>
                                            <input
                                                type="email"
                                                required
                                                className="w-full p-2 bg-[#1a2a3a] border border-gray-600 rounded text-white focus:border-[#00bcd4] outline-none transition"
                                                value={formData.email_cliente}
                                                onChange={(e) => setFormData({...formData, email_cliente: e.target.value})}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">Assunto:</label>
                                            <input
                                                type="text"
                                                className="w-full p-2 bg-[#1a2a3a] border border-gray-600 rounded text-white focus:border-[#00bcd4] outline-none transition"
                                                value={formData.assunto}
                                                onChange={(e) => setFormData({...formData, assunto: e.target.value})}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">Mensagem:</label>
                                            <textarea
                                                className="w-full p-2 bg-[#1a2a3a] border border-gray-600 rounded text-white focus:border-[#00bcd4] outline-none transition"
                                                rows={3}
                                                value={formData.mensagem}
                                                onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
                                                placeholder="Digite a mensagem aqui..."
                                            />
                                        </div>
                                        <div className="flex flex-col gap-2 pt-4">
                                            <button type="submit" className="bg-[#ff5722] text-white px-4 py-2 rounded hover:bg-[#e64a19] transition font-medium">
                                                Salvar Alterações
                                            </button>
                                            <button type="button" onClick={handleCancelEdit} className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition">
                                                Cancelar
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}
                            {!editingId && (
                                <div className="bg-[#0f172a] border border-gray-700 p-6 rounded-lg text-center">
                                    <p className="text-gray-500">Selecione um registro para editar</p>
                                </div>
                            )}
                        </div>

                        {/* LISTAGEM - Coluna Direita (2 cols) */}
                        <div className="col-span-2">
                            {/* FEEDBACK DE STATUS */}
                            {status && (
                                <div className="mb-4 p-3 bg-[#00bcd4]/20 text-[#00bcd4] rounded-lg font-medium text-sm border border-[#00bcd4]/50">
                                    {status}
                                </div>
                            )}

                            {/* TABELA */}
                            <div className="bg-[#0f172a] border border-gray-700 p-6 rounded-lg overflow-x-auto">
                                <h2 className="text-xl font-bold mb-4 text-white">Mensagens Recebidas</h2>
                                {mensagem.length === 0 ? (
                                    <p className="text-gray-500 text-center py-8">Nenhuma mensagem encontrada.</p>
                                ) : (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left text-sm">
                                            <thead>
                                                <tr className="border-b border-gray-700">
                                                    <th className="p-3 text-[#ff5722] font-bold">ID</th>
                                                    <th className="p-3 text-[#ff5722] font-bold">Nome</th>
                                                    <th className="p-3 text-[#ff5722] font-bold">Email</th>
                                                    <th className="p-3 text-[#ff5722] font-bold">Assunto</th>
                                                    <th className="p-3 text-[#ff5722] font-bold">Ações</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {mensagem.map((msg: any) => (
                                                    <tr key={msg.id} className="border-b border-gray-700 hover:bg-[#1a2a3a] transition">
                                                        <td className="p-3 text-gray-400">{msg.id}</td>
                                                        <td className="p-3 text-gray-300">{msg.nome_cliente}</td>
                                                        <td className="p-3 text-gray-300 text-xs">{msg.email_cliente}</td>
                                                        <td className="p-3 text-gray-300 max-w-xs truncate">{msg.assunto}</td>
                                                        <td className="p-3 flex gap-2">
                                                            <button 
                                                                onClick={() => handleEditClick(msg)} 
                                                                className="text-xs bg-[#ff5722] text-white px-3 py-1 rounded hover:bg-[#e64a19] font-medium transition"
                                                            >
                                                                Editar
                                                            </button>
                                                            <button 
                                                                onClick={() => handleDelete(msg.id)} 
                                                                className="text-xs bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 font-medium transition"
                                                            >
                                                                Excluir
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}