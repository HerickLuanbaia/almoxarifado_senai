import { Container, Box, TestField, Button, Typography, paper, menuItem } from "@mui/material";
import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom"

export default function register(){
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [setor, setSetor] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setErro] = useState("");

    const handleRegister = async () => {
        if(!name || !email || !setor || !password || !confirmPassword){
            setError("Preencha todos os campos!")
            return;
        }

        if(password !== confirmPassword){
            setErro("As senhas não condicidem!");
            return;
        }
    
}
            
}