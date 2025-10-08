"use client";
import { useState } from "react";
import styles from "@/styles/todo.module.scss";

export default function TodoInput({ addTodo }: { addTodo: (text: string, deadline: string) => void }) {
    const [text, setText] = useState("");
    const [deadline, setDeadline] = useState("");

    const handleAdd = () => {
        if (text.trim() === "" || deadline.trim() === "") 
            return;

        addTodo(text.trim(), deadline);
        setText("");
        setDeadline("");
    };

    return (
        <div className={styles.inputGroup}>
            <input
                type="text"
                placeholder="Thêm việc cần lm mới.."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <input
                type="datetime-local"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                style={{
                    background: "#1f1f1f",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    padding: "0.7rem",
                }}
            />
            <button onClick={handleAdd}>Thêm</button>
        </div>
    );
}
