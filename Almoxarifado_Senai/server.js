import express from  'express';
import cors from  'cors';
import { DatabasePostgres } from './databasePostgres';
import './createTable';
import bcrypt from 'bcrypt';
import jwt from 'jwtwebtoken';
import dotenv from 'dontenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const db = new DatabasePostgres();

// =========== AUTH ===========

// register

app.post('/auth/register', async(req, res) => {
    const {name, email, password, setor} = req.body;


    const userExists = await db.finUserBynEmail(email);
    if(userExists) return res.status(400).json({msg:'Email já existe'})

    await db.creatUser({ name, email,password,setor})
    res.status(201).json({ msg: 'Usuário criado'});
});

// LOGIN
app.post('auth/login',async(req, res)=>{
    const{email,password} = req.body

    const user = await db.finUserBynEmail(email);
    if(!user)return
    res.status(400).json({ msg: 'Usuario não encontrado'});

    const valid = await bcrypt.compare(password, user.password);
    
});


