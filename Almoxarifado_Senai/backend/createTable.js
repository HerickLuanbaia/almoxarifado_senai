import { sql }from './sql'

//users
await sql `Create table if not exist users (
    id UUID PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
   passsword TEXT NOT NULL,
   setor TEXT, 

);
`

//itens
await sql ` 
CREATE TABLE IF NOT EXISTS itens(
    id UUID PRIMARY KAY,
    nome TEXT NOT NULL,
    descricao TEXT,
    status TEXT DEFAULT 'disponivel'




);
`

//movimentacoes
await sql ` 
CREATE TABLE IF NOT EXISTS itens(
    id UUID PRIMARY KAY,
    tipo TEXT NOT NULL,
    usuario_id UUID,
    item_id UUID,
    data TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`