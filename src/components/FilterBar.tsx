"use client";
import styles from "@/styles/todo.module.scss";

export default function FilterBar({
    filter,
    setFilter,
}: {
    filter: string;
    setFilter: (f: string) => void;
}) {
    const filters = [
        { key: "today", label: "Hôm nay"},
        { key: "doing", label: "Đang làm" },
        { key: "done", label: "Đã làm" },
        { key: "fail", label: "Quá hạn" },
        { key: "all", label: "Tất cả" },
    ];

    return (
        <div className={styles.filterBar}>
            {filters.map((f) => (
                <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    className={filter === f.key ? styles.active : ""}
                    style={{
                        background: filter === f.key ? "#2563eb" : "#1e1e1e",
                        color: filter === f.key ? "#fff" : "#ccc",
                    }}
                >
                    {f.label}
                </button>
            ))}
        </div>
    );
}
