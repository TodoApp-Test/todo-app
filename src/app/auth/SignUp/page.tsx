'use client';
import { useState } from 'react';
import styles from '@/styles/auth.module.scss';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useRouter } from 'next/router';

function SignUp() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [msg, setMsg] = useState('');
    const router = useRouter();

    const handleRegister = async () => {
        try {
            await axios.post("http://localhost:8000/api/signup", {
                username,
                password
            },{
                headers: { 
                    'Content-Type': 'application/json' 
                },
            }).then((response) => {
                toast.success("đăng kí thành công");
                router.push("/SignIn");
            })
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Lỗi không xác định");
        }
        const res = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
        });
    };

    return (
        <div className={styles.container}>
            <h2>Đăng ký tài khoản</h2>
            <input placeholder="username" onChange={(e) => setUsername(e.target.value)} />
            <input placeholder="password" type="password" onChange={(e) => setPassword(e.target.value)} />
            <input placeholder="confirm password" type="password" onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handleRegister}>Đăng ký</button>
            <p>{msg}</p>
        </div>
    );
}

export default SignUp;