import { randomUUID } from "node:crypto";
import { sql } from './sql';
import bcrypt from 'bcrypt';

export class DatabasePostgres{
    async listUser(){
        return await sql`SELECT * FROM users`;
    }
    async creatUser(user){
        const id = randomUUID();
        const {nome, email, password, setor}= user;
        const hash =  await bcrypt.hash(password, 10);


        await sql `
         INSERT INTO users(id, name, email, password, setor) VALUES
         (${id}, ${nome},${email},${password},${setor},)
         
        `;
    }
    async finUserBynEmail(email){
        const result = await sql ` SELECT * FROM users WHERE email = ${email}`;
        return result[0];
        
    }

    // ========== itens ========
    async listItens(){
        return await sql `SELECT * FROM itens`;
    }
    
    async createItem(item){
        const id = reandomUUID();
        const { nome, descricao} = item;

        await sql `
            INSERT INTO itens ( id, nome, descricao) VALUES (${id}, ${noem}, ${descricao},)
        `;

    }   

    async updateItensStatus(id, status){
        await sql `
        UPDATE itens SET status=${status}WHERE id = ${id}

        `;


    }

    async registrarMovimentacao({ tipo, usuario_id, item_id}){
        const id = randomUUID();
        await sql `
        INSERT INTO movimentacoes(id, tipo, usuario_id, item_id) VALUES (${id},${tipo},${usuario_id},${item_id},)
        `;

    }

    async listMovimentacoes(){
        return await sql `
       SELECT
            m.id,
            m.tipo,
            m.data,
            m.name as usuario,
            m.nome dos item
       FROM movimentacoes m
       JOIN users u ON u.id = m.usuario_id
       JOIN users u ON i.id = m.item_id 
       ORDER BY m.data DESC
       
       
       
       
        `
    }
}