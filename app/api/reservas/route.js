import pool from '@/lib/db';
import { NextResponse } from 'next/server';
import { error } from 'node:console';

export async function GET() {
    try{
        const[rows] = await pool.execute('SELECT * FROM Reservas ORDER BY id DESC');
        return NextResponse.json(rows);
    }catch(error){
        console.error(error);
        return NextResponse.json({error: 'Erro ao buscar reservas'}, {status: 500});
    }
}

export async function POST(request) {
    try{
        const{id_cliente, id_mesa, data_reserva, horario, num_pessoas, observacoes}=await request.json();
        if (!id_cliente || !id_mesa || !data_reserva) {
            return NextResponse.json({error:'ID do cliente, ID da mesa e data da reserva são obrigatórios'}, {status: 400});
        }
        const query = 'INSERT INTO Reservas (id_cliente, id_mesa, data_reserva, horario, num_pessoas, observacoes) VALUES (?, ?, ?, ?, ?, ?)';
        const [result] = await pool.execute(query, [id_cliente, id_mesa, data_reserva, horario, num_pessoas, observacoes]);

        return NextResponse.json({message: 'Criado', id: result.insertId}, {status: 201});
    }catch(error){
        console.error('Erro ao criar reserva:', error);
        return NextResponse.json({error: 'Erro ao criar reserva', details: error.message}, {status: 500});
    }
}

export async function PUT(request) {
    try{
        const{id, id_cliente, id_mesa, data_reserva, horario, num_pessoas, observacoes} = await request.json();

        if (!id || !id_cliente || !id_mesa || !data_reserva) {
            return NextResponse.json({error: 'ID, ID do cliente, ID da mesa e data da reserva são obrigatórios'}, {status:400});
        }

        const query = 'UPDATE Reservas SET id_cliente = ?, id_mesa = ?, data_reserva = ?, horario = ?, num_pessoas = ?, observacoes = ? WHERE id = ?';
        await pool.execute(query, [id_cliente, id_mesa, data_reserva, horario, num_pessoas, observacoes, id]);

        return NextResponse.json({message: 'Reserva alterada!'})
    }catch(error){
        console.error('Erro ao atualizar reserva:', error);
        return NextResponse.json({error: 'Erro ao atualizar reserva', details: error.message}, {status: 500});
    }
}

export async function DELETE(request) {
    try{
        const {id} = await request.json();
        if (!id) {
            return NextResponse.json({error: 'ID é obrigatório'}, {status: 400});
        }
        await pool.execute('DELETE FROM Reservas WHERE id = ?' , [id]);
        return NextResponse.json({message: 'Reserva excluída!'});
    }catch(error){
        console.error('Erro ao excluir reserva:', error);
        return NextResponse.json({error: 'Erro ao excluir reserva', details: error.message}, {status: 500});
    }
}