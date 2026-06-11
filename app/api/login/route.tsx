import pool from '@/lib/db';
import { error } from 'console';
import { NextResponse, NextRequest } from 'next/server';

export async function POST(request:NextRequest) {
    try{
        const { email_cliente, senha} = await request.json();
        if (!email_cliente || !senha) {
            return NextResponse.json(
                {error: 'Email e senha são obrigatorios'},
                {status: 400}
            );
        }
        const [rows]: any= await pool.execute(
            'SELECT id, nome_cliente, email_cliente, categoria FROM Clientes WHERE email_cliente = ? AND senha = ?',
            [email_cliente, senha]
        );
        if (rows.length === 0) {
            return NextResponse.json(
                {error: 'Email ou senha inválidos'},
                {status: 401}
            );
        }
        const usuario = rows[0];

        return NextResponse.json({
            message: 'Login realizado com sucesso!',
            user:{
                id: usuario.id,
                nome: usuario.nome_cliente,
                email: usuario.email_cliente,
                categoria: usuario.categoria || 'cliente' // Supondo que a categoria seja 'cliente' por padrão
            }
        }, {status: 200});
        
    }catch (error) {
    console.error('Erro no login:', error);
    return NextResponse.json(
      { error: 'Erro interno no servidor ao tentar entrar.' }, 
      { status: 500 }
    );
  }
}