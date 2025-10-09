"use client";
import { useEffect, useState } from "react";
import TodoInput from "./TodoInput";
import TodoItem from "./TodoItem";
import FilterBar from "./FilterBar";
import styles from "@/styles/todo.module.scss";
import EditTodo from "./EditTodo";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { toVietnamTime } from "@/utils/formatDate";

export interface Todo {
    id: string;
    text: string;
    done: boolean;
    deadline: string;
}

export interface TodoCreationRequest {
    text: string;
    deadline: string;
}

export interface TodoUpdateRequest {
    text: string;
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

    const router = useRouter();

    const addTodo = (text: string, deadline: string) => {
        const newTodo: TodoCreationRequest = {
            text: text.trim(),
            deadline
        };

        const token = sessionStorage.getItem("token");

        axios.post("/api/tasks/create", {
            newTodo
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then((response) => {
            console.log(response);
            toast.success(response?.data?.message);
            setTodos(todo => [...todo, ...response.data.task]);
        }).catch((error) => {
            toast.error(error?.response?.data?.error || "lỗi tạo bài viết mới");
        })
    };

    const toggleDone = (todoId: string, handle: boolean) => {
        const token = sessionStorage.getItem("token");

        axios.post(`/api/tasks/toggle/${todoId}`, {
            handle
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then((response) => {
            console.log(response);
            toast.success(response?.data?.message);
            setTodos(todos.map(todo => {
                if (response.data.task[0].id === todo.id) 
                    return response.data.task[0]; 
                return todo;
            }));

        }).catch((error) => {
            toast.error(error?.response?.data?.error || "lỗi toggle bài viết");
        })
    };

    const removeTodo = (id: string) => {
        const token = sessionStorage.getItem("token");
        if (!token) {
            router.push("/auth/SignIn");
            return;
        }

        axios.delete(`/api/tasks/delete/${id}`,{
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then((response) => {
            console.log(response);
            toast.success(response?.data?.message);
            setTodos(todos.filter(todo => todo.id != id));
        }).catch((error) => {
            toast.error(error?.response?.data?.error || "lỗi k xoá được todo");
        })
    };

    const updateTodo = (todoId: string, newText: string, newDeadline: string) => {
        const updateRequest: TodoUpdateRequest = {
            text: newText,
            deadline: newDeadline
        };

        const token = sessionStorage.getItem("token");

        axios.post(`/api/tasks/update/${todoId}`, {
            updateRequest
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then((response) => {
            console.log(response);
            toast.success(response?.data?.message);
            setTodos(todos.map(todo => {
                if (response.data.task[0].id === todo.id) 
                    return response.data.task[0]; 
                return todo;
            }));
            cancelEdit();
        }).catch((error) => {
            toast.error(error?.response?.data?.error || "lỗi update bài viết");
        })
    };

    const openUpdateComponent = (id: string) => {
        const todo = todos.find(t => t.id === id);
        setTodoUpdateData(todo ? todo : null);
    }

    const cancelEdit = () => {
        setTodoUpdateData(null);
    };

    useEffect(() => {
        const token = sessionStorage.getItem("token");
        if (!token) {
            router.push("/auth/SignIn");
            return;
        }

        if (filter === "today") {
            axios.get("/api/tasks/today", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }).then((response) => {
                console.log(response);
                setTodos([...response.data.tasks]);
            }).catch((error) => {
                console.log(error);
                toast.warn(error?.response?.data?.error || "lỗi k lấy đc dữ liệu")
            })
        }
        if (filter === "done") {
            axios.get("/api/tasks/done", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }).then((response) => {
                console.log(response);
                setTodos([...response.data.tasks]);
            }).catch((error) => {
                console.log(error);
                toast.warn(error?.response?.data?.error || "lỗi k lấy đc dữ liệu")
            })
        }

        if (filter === "doing") {
            axios.get("/api/tasks/doing", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }).then((response) => {
                console.log(response);
                setTodos([...response.data.tasks]);
            }).catch((error) => {
                console.log(error);
                toast.warn(error?.response?.data?.error || "lỗi k lấy đc dữ liệu")
            })
        }

        if (filter === "fail") {
            axios.get("/api/tasks/fail", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }).then((response) => {
                console.log(response);
                setTodos([...response.data.tasks]);
            }).catch((error) => {
                console.log(error);
                toast.warn(error?.response?.data?.error || "lỗi k lấy đc dữ liệu")
            })
        }

        if (filter === "all") {
            axios.get("/api/tasks/all", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }).then((response) => {
                console.log(response);
                setTodos([...response.data.tasks]);
            }).catch((error) => {
                console.log(error);
                toast.warn(error?.response?.data?.error || "lỗi k lấy đc dữ liệu")
            })
        }

    }, [filter])

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Todo App</h1>
            <TodoInput addTodo={addTodo} />

            <FilterBar filter={filter} setFilter={setFilter} />

            <ul className={styles.list}>
                {todos.map((todo, index) => (
                <TodoItem
                    key={index}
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
