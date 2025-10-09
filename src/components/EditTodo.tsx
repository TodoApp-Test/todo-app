"use client";
import { useState } from "react";
import { Todo } from "./TodoList";
import styles from "@/styles/todo.module.scss";
import { formatDeadline } from "@/utils/formatDate";

interface EditTodoProps {
    todo: Todo;
    onSave: (id: string, newText: string, newDeadline: string) => void;
    onCancel: () => void;
}

export default function EditTodo({ todo, onSave, onCancel }: EditTodoProps) {
    const [text, setText] = useState(todo.text);
    const [deadline, setDeadline] = useState(todo.deadline);

    const handleSave = () => {
        if (text.trim() === "") return;
        onSave(todo.id, text, deadline);
    };

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalBox}>
                <h2>Sửa công việc</h2>
                <div className={styles.editForm}>
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Chỉnh sửa việc cần làm..."
                    />
                    <input
                        type="datetime-local"
                        value={formatDeadline(deadline)}
                        onChange={(e) => setDeadline(e.target.value)}
                    />
                </div>
                <div className={styles.editButtons}>
                    <button onClick={handleSave}>Lưu</button>
                    <button onClick={onCancel}>Hủy</button>
                </div>
            </div>
        </div>
    );
}
