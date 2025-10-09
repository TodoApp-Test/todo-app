"use client";
import { formatDateTime } from "@/utils/formatDate";
import { Todo } from "./TodoList";
import styles from "@/styles/todo.module.scss";

export default function TodoItem({
    todo,
    toggleDone,
    removeTodo,
    openUpdateComponent
}: {
    todo: Todo;
    toggleDone: (id: string, handle: boolean) => void;
    removeTodo: (id: string) => void;
    openUpdateComponent: (id: string) => void;
}) {
    const now = new Date();
    const isFail: boolean = !!todo.deadline && !todo.done && 
        formatDateTime(String(now)) > formatDateTime(todo.deadline);

    return (
        <li
            className={styles.item}
            style={{
                opacity: todo.done ? 0.5 : 1,
                borderLeft: isFail ? 
                    "4px solid #f55" : 
                    todo.done ? 
                        "4px solid green" : 
                        "4px solid #444",
            }}
        >
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <span
                    onClick={() => toggleDone(todo.id, !todo.done)}
                    style={{
                        textDecoration: todo.done ? "line-through" : "none",
                        cursor: "pointer",
                        padding: "6px 0"
                    }}
                > {todo.text} </span>
                {todo.deadline && (
                    <div 
                        style={{ cursor: "pointer", color: isFail ? "#f55" : "#aaa" }} 
                        onClick={() => toggleDone(todo.id, !todo.done)}
                    >
                        Hạn: {formatDateTime(todo.deadline)}
                    </div>
                )}
            </div>
            <div className={styles.action}>
                <button onClick={() => openUpdateComponent(todo.id)}>sửa</button>
                <button onClick={() => removeTodo(todo.id)}>xoá</button>
            </div>
            
        </li>
    );
}
