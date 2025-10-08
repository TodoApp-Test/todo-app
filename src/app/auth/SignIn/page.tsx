'use client';
import { useState } from 'react';
import styles from '@/styles/auth.module.scss';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { toast } from 'react-toastify';
import Link from 'next/link';

function SignIn() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleLogin = async () => {
        try {
            const response = await axios.post("/api/auth/login", {
                username,
                password
            }, {
                headers: {
                    'Content-Type': 'application/json'
                },
            });
            
            if (typeof window !== 'undefined') {
                sessionStorage.setItem('token', response.data.result);
            }

            router.push('/');
        } catch (error: any) {
            console.log(error);
            toast.error(error?.response?.data?.error || "Lỗi không xác định");
        }
    };


    return (
        <div className={styles.container}>
            <h2>Đăng nhập</h2>
            <input placeholder="username" onChange={(e) => setUsername(e.target.value)} />
            <input placeholder="password" type="password" onChange={(e) => setPassword(e.target.value)} />
            <Link href="/auth/SignUp">chưa có tài khoản?</Link>
            <button onClick={handleLogin}>Đăng nhập</button>
        </div>
    );
}

export default SignIn;
