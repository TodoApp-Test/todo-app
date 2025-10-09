'use client';
import { useState } from 'react';
import styles from '@/styles/auth.module.scss';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

function SignUp() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [msg, setMsg] = useState('');
    const router = useRouter();

    const handleRegister = async () => {
        if (username.trim().length < 8) {
            toast.error("username phải có 8 kí tự");
            return;
        }
        if (password.length < 8) {
            toast.error(" mật khẩu phải có 8 kí tự");
            return;
        }
        if (password != confirmPassword) {
            toast.error("mật khẩu nhập lại k chuẩn");
            return;
        }

        await axios.post("/api/auth/register", {
            username: username.trim(),
            password: password.trim()
        },{
            headers: { 
                'Content-Type': 'application/json' 
            },
        }).then((response) => {
            toast.success("đăng kí thành công");
            router.push("/auth/SignIn");
        }).catch((error) => {
            toast.error(error?.response?.data?.error || "Lỗi không xác định");
        })

    };

    return (
        <div className={styles.container}>
            <h2>Đăng ký tài khoản</h2>
            <input placeholder="username" onChange={(e) => setUsername(e.target.value)} />
            <input placeholder="password" type="password" onChange={(e) => setPassword(e.target.value)} />
            <input placeholder="confirm password" type="password" onChange={(e) => setConfirmPassword(e.target.value)} />
            <Link href="/auth/SignIn">đã có tài khoản?</Link>
            <button onClick={handleRegister}>Đăng ký</button>
            <p>{msg}</p>
        </div>
    );
}

export default SignUp;