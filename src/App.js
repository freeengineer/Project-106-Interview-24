import { useState } from "react";
import "./styles.css";

const TASKS = [
  {
    task: "Odayı temizle",
    subtasks: ["Çamaşır yap", "Masa düzenle", "Zeminleri sil"],
  },
  {
    task: "Çalış",
    subtasks: ["Kimya tekrarı yap", "Bir React kodlama sorununu çöz"],
  },
  {
    task: "Web sitesi oluştur",
    subtasks: [
      "Teknoloji yığını seç",
      "Sayfaları tasarla",
      "Geliştir",
      "Yayınla",
    ],
  },
];

function App() {
  const [tasks, setTasks] = useState(TASKS);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: 30,
      }}
      className="box"
    >
      <TasksAndSubtasks taskArray={tasks} setTaskArray={setTasks} />
    </div>
  );
}

const TasksAndSubtasks = ({ taskArray, setTaskArray }) => {
  const toggleSubtask = (taskIndex, subIndex) => {
    const updated = taskArray.map((t, i) => {
      if (i !== taskIndex) return t;
      const subtasks = t.subtasks.map((s, j) => {
        if (typeof s === "string") return s;
        return s;
      });

      const normalized = subtasks.map((s) =>
        typeof s === "string" ? { text: s, completed: false } : s
      );

      normalized[subIndex].completed = !normalized[subIndex].completed;

      return { ...t, subtasks: normalized };
    });

    setTaskArray(updated);
  };

  const removeCompletedTasks = () => {
    const filtered = taskArray.filter((t) => {
      const subtasks = t.subtasks.map((s) =>
        typeof s === "string" ? { text: s, completed: false } : s
      );
      const alldone = subtasks.every((s) => s.completed);
      return !alldone;
    });
    setTaskArray(filtered);
  };

  return (
    <div>
      {taskArray.map((t, i) => {
        const subtasks = t.subtasks.map((s) =>
          typeof s === "string" ? { text: s, completed: false } : s
        );
        const alldone = subtasks.every((s) => s.completed);

        return (
          <div key={i} style={{ marginBottom: 15 }}>
            <div
              style={{
                fontWeight: "bold",
                textDecoration: alldone ? "line-through" : "none",
              }}
            >
              {t.task}
            </div>
            <ul style={{ marginLeft: 20 }}>
              {subtasks.map((s, j) => (
                <li
                  key={j}
                  onClick={() => toggleSubtask(i, j)}
                  style={{
                    cursor: "pointer",
                    textDecoration: s.completed ? "line-through" : "none",
                  }}
                >
                  {s.text}
                </li>
              ))}
            </ul>
          </div>
        );
      })}

      <button onClick={removeCompletedTasks}>
        Tamamlanmış Görevleri Kaldır
      </button>
    </div>
  );
};

export default App;
