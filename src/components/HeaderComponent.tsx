'use client'
import styles from "@/styles/todo.module.scss";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
interface IUser {
    id: number;
    username: string;
}
export default function HeaderComponent() {
    const [user, setUser] = useState<IUser | null>(null);

    const router = useRouter();

    useEffect(() => {
        const token = sessionStorage.getItem("token");

        if (!token) {
            router.push("/auth/SignIn");
            return;
        }

        const getProfile = async () => {
            try {
                const response = await axios.get("/api/profile", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                
                setUser(response.data.userProfile || response.data.user);
            } catch (err) {
                console.log(err);
                toast.error("Lỗi lấy dữ liệu");
                sessionStorage.removeItem("token");
                router.push("/auth/SignIn");
            }
        };

        getProfile();
    }, []); 

    useEffect(() => {
        const interval = setInterval(() => {
            const token = sessionStorage.getItem("token");
            if (token) {
                clearInterval(interval);

                const getProfile = async (token: string) => {
                    try {
                        const response = await axios.get("/api/profile", {
                            headers: { Authorization: `Bearer ${token}` }
                        });
                        
                        setUser(response.data.userProfile || response.data.user);
                    } catch (err) {
                        console.log(err);
                        toast.error("Lỗi lấy dữ liệu");
                        sessionStorage.removeItem("token");
                        router.push("/auth/SignIn");
                    }
                };
                getProfile(token); 
            }
        }, 50);
    }, []);


    const handleLogout = () => {
        sessionStorage.removeItem("token");
        setUser(null);
        router.push("/auth/SignIn");
    }

    return (
        <>
            <div className={styles.header}>
                {user ? <>
                    <div className={styles.auth}>Xin chào, <strong>{user.username}</strong></div>

                    <button onClick={handleLogout}>đăng xuất</button> 
                </> : 
                <button onClick={() => router.push("/auth/SignIn")}>đăng nhập</button>}
            </div>
        </>
    )
}