"use client";
import { useState } from "react";
import TodoInput from "./TodoInput";
import TodoItem from "./TodoItem";
import FilterBar from "./FilterBar";
import styles from "@/styles/todo.module.scss";
import EditTodo from "./EditTodo";

export interface Todo {
    id: string;
    text: string;
    done: boolean;
    deadline: string;
}

export default function TodoList() {
    const fakeData: Todo[] = [
        {
            id: "1",
            text: "học Supabase",
            done: false,
            deadline: "2025-10-07T12:00"
        },
        {
            id: "2",
            text: "hoàn thành giao diện Todo App",
            done: true,
            deadline: "2025-10-07T01:00"
        },
        {
            id: "3",
            text: "học ts",
            done: false,
            deadline: "2025-10-12T11:00"
        },
        {
            id: "4",
            text: "học NextJs",
            done: false,
            deadline: "2025-10-11T05:00"
        },
        {
            id: "5",
            text: "học spring boot",
            done: false,
            deadline: "2025-10-13T05:00"
        },
        {
            id: "6",
            text: "Học toán rời rạc",
            done: false,
            deadline: "2025-09-11T11:00"
        },
        {
            id: "7",
            text: "chơi game",
            done: false,
            deadline: "2025-10-09T16:00"
        }
    ];
    const [todos, setTodos] = useState<Todo[]>([]);
    const [filter, setFilter] = useState("today");
    const [todoUpdateData, setTodoUpdateData] = useState<Todo | null>(null);

    const addTodo = (text: string, deadline: string) => {
        const newTodo: Todo = {
            id: Date.now().toString(),
            text,
            done: false,
            deadline
        };
        
        setTodos([newTodo, ...todos]);
    };

    const toggleDone = (id: string) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, done: !todo.done } : todo
        ));
    };

    const removeTodo = (id: string) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const updateTodo = (id: string, newText: string, newDeadline: string) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, text: newText, deadline: newDeadline } : todo
        ));
        setTodoUpdateData(null);
    };

    const openUpdateComponent = (id: string) => {
        const todo = todos.find(t => t.id === id);
        setTodoUpdateData(todo ? todo : null);
    }

    const cancelEdit = () => {
        setTodoUpdateData(null);
    };

    const filteredTodos = todos.filter(todo => {
        const now = new Date();
        const deadline = todo.deadline ? new Date(todo.deadline) : null;

        if (filter === "today") {
            const now = new Date();
            const dl = new Date(todo.deadline);
            return dl.getDate() === now.getDate();
            
        }

        if (filter === "done")
            return todo.done;

        if (filter === "doing")
            return !todo.done && (!deadline || deadline >= now);

        if (filter === "fail")
            return !todo.done && deadline && deadline < now;

        return true;
    });

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Todo App</h1>
            <TodoInput addTodo={addTodo} />

            <FilterBar filter={filter} setFilter={setFilter} />

            <ul className={styles.list}>
                {filteredTodos.map(todo => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    toggleDone={toggleDone}
                    removeTodo={removeTodo}
                    openUpdateComponent={openUpdateComponent}
                />
                ))}
            </ul>

            {todoUpdateData && 
                <EditTodo 
                    todo={todoUpdateData} 
                    onSave={updateTodo}
                    onCancel={cancelEdit}
                />}
        </div>
    );
}
