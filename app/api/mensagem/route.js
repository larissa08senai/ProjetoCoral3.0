import pool from '@/lib/db';
import { NextResponse } from 'next/server';
import { error } from 'node:console';

export async function GET() {
    try{
        const[rows] = await pool.execute('SELECT * FROM Mensagem ORDER BY id DESC');
        return NextResponse.json(rows);
    }catch(error){
        console.error(error);
        return NextResponse.json({error: 'Erro ao buscar mensagem'}, {status: 500});
    }
}

export async function POST(request) {
    try{
        const{nome_cliente, email_cliente, assunto, mensagem, data_envio}=await request.json();
        if (!nome_cliente || !email_cliente) {
            return NextResponse.json({error:'Nome e Email Obrigatórios'}, {status: 400});
        }
        const query = 'INSERT INTO Mensagem (nome_cliente, email_cliente, assunto, mensagem) VALUES (?, ?, ?, ?)';
        const [result] = await pool.execute(query, [nome_cliente, email_cliente,assunto,mensagem]);

        return NextResponse.json({message: 'Criado', id: result.insertId}, {status: 201});
    }catch(error){
        console.error('Erro ao criar contato:', error);
        return NextResponse.json({error: 'Erro ao criar contato', details: error.message}, {status: 500});
    }
}

export async function PUT(request) {
    try{
        const{id, nome_cliente, email_cliente, assunto, mensagem} = await request.json();

        if (!id || !nome_cliente || !email_cliente) {
            return NextResponse.json({error: 'ID, Nome e Email são obrigatórios'}, {status:400});
        }

        const query = 'UPDATE Mensagem SET nome_cliente = ?, email_cliente = ?, assunto = ?, mensagem = ? WHERE id = ?';
        await pool.execute(query, [nome_cliente,email_cliente,assunto,mensagem,id]);

        return NextResponse.json({message: 'Mensagem alterada!'})
    }catch(error){
        return NextResponse.json({error: 'Erro ao atualizar'}, {status: 500});
    }
}

export async function DELETE(request) {
    try{
        const {id} = await request.json();
        if (!id) {
            return NextResponse.json({error: 'ID é obrigatório'}, {status: 400});
        }
        await pool.execute('DELETE FROM Mensagem WHERE id = ?' , [id]);
        return NextResponse.json({message: 'Mensagem excluída!'});
    }catch(error){
        return NextResponse.json({error: 'Erro ao excluir'}, {status: 500});
    }
}