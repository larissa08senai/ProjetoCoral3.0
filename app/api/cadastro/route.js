import pool from '../../../lib/db';
import { NextResponse } from 'next/server';

// 1. MÉTODO GET - BUSCAR TODOS OS CLIENTES 
export async function GET() {
  try {
    const [rows] = await pool.execute('SELECT * FROM Clientes ORDER BY id DESC');
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Erro ao buscar clientes' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { nome_cliente, data_cadastro, email_cliente, categoria, senha } = await request.json();
    if (!nome_cliente || !email_cliente || !senha) {
      return NextResponse.json({ error: 'Nome, Email e Senha são obrigatórios' }, { status: 400 });
    }
    const query = 'INSERT INTO Clientes (nome_cliente, email_cliente, categoria, senha) VALUES (?, ?, ?, ?)';
    const [result] = await pool.execute(query, [nome_cliente, email_cliente, categoria, senha]);
    
    return NextResponse.json({ message: 'Criado!', id: result.insertId }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Erro ao criar cliente' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    
    const { id, nome_cliente, data_cadastro, email_cliente, categoria, senha } = await request.json();

    if (!id || !nome_cliente || !email_cliente || !senha) {
      return NextResponse.json({ error: 'ID, Nome, Email e Senha são obrigatórios' }, { status: 400 });
    }

    const query = 'UPDATE Clientes SET nome_cliente = ?, data_cadastro = ?, email_cliente = ?, categoria = ?, senha = ? WHERE id = ?';
    await pool.execute(query, [nome_cliente, data_cadastro, email_cliente, categoria, senha, id]);

    return NextResponse.json({ message: 'Cliente atualizado com sucesso!' });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao atualizar cliente' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json({ error: 'O ID é obrigatório para exclusão' }, { status: 400 });
    }
    
    await pool.execute('DELETE FROM Clientes WHERE id = ?', [id]);
    return NextResponse.json({ message: 'Cliente excluído com sucesso!' });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao excluir cliente' }, { status: 500 });
  }
}