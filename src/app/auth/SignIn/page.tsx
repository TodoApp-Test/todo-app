'use client';
import { useState } from 'react';
import styles from '@/styles/auth.module.scss';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { toast } from 'react-toastify';

function SignIn() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleLogin = async () => {
        try {
            await axios.post("http://localhost:8000/api/login",{
                username,
                password
            }, {
                headers: {
                    'Content-Type': 'application/json' 
                },
            }).then((response) => {
                localStorage.setItem("token", response.data.result);
                router.push('/');
            })
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Lỗi không xác định");
        }
    };

    return (
        <div className={styles.container}>
            <h2>Đăng nhập</h2>
            <input placeholder="username" onChange={(e) => setUsername(e.target.value)} />
            <input placeholder="password" type="password" onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handleLogin}>Đăng nhập</button>
        </div>
    );
}

export default SignIn;
