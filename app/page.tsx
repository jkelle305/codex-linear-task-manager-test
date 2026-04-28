"use client";

import { FormEvent, useMemo, useState } from "react";

type Filter = "all" | "active" | "completed";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
};

const initialTasks: Task[] = [
  {
    id: "sample-1",
    title: "Review the Linear project scope",
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-2",
    title: "Create the first task",
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  );
  const activeCount = tasks.length - completedCount;
  const visibleTasks = useMemo(() => {
    if (filter === "active") {
      return tasks.filter((task) => !task.completed);
    }

    if (filter === "completed") {
      return tasks.filter((task) => task.completed);
    }

    return tasks;
  }, [filter, tasks]);

  const filters: Array<{ label: string; value: Filter; count: number }> = [
    { label: "All", value: "all", count: tasks.length },
    { label: "Active", value: "active", count: activeCount },
    { label: "Completed", value: "completed", count: completedCount },
  ];

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }

    setTasks((currentTasks) => [
      {
        id: crypto.randomUUID(),
        title: trimmedTitle,
        completed: false,
        createdAt: new Date().toISOString(),
      },
      ...currentTasks,
    ]);
    setTitle("");
  }

  function toggleTask(taskId: string) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function deleteTask(taskId: string) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-5 py-8 sm:px-8 sm:py-12">
      <section className="mb-8">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
          Codex Linear Test App
        </p>
        <h1 className="text-4xl font-bold text-slate-950 sm:text-5xl">
          Task Manager
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
          Add a task, mark it complete, and remove it when it is no longer
          needed.
        </p>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <form className="flex flex-col gap-3 sm:flex-row" onSubmit={addTask}>
          <label className="sr-only" htmlFor="task-title">
            Task title
          </label>
          <input
            id="task-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Add a task..."
            className="min-h-12 flex-1 rounded-md border border-slate-300 bg-white px-4 text-slate-950 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
          />
          <button
            type="submit"
            className="min-h-12 rounded-md bg-blue-700 px-5 font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200"
          >
            Add task
          </button>
        </form>
      </section>

      <section className="mt-5 rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <h2 className="text-lg font-semibold text-slate-950">Tasks</h2>
          <p className="text-sm text-slate-500">
            {activeCount} active, {completedCount} complete
          </p>
        </div>

        <div className="border-b border-slate-200 px-4 py-3 sm:px-5">
          <div
            aria-label="Task filters"
            className="grid grid-cols-3 rounded-md bg-slate-100 p-1"
            role="group"
          >
            {filters.map((taskFilter) => {
              const isSelected = taskFilter.value === filter;

              return (
                <button
                  aria-pressed={isSelected}
                  className={`min-h-10 rounded px-2 text-sm font-semibold transition ${
                    isSelected
                      ? "bg-white text-blue-700 shadow-sm"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                  key={taskFilter.value}
                  onClick={() => setFilter(taskFilter.value)}
                  type="button"
                >
                  {taskFilter.label}{" "}
                  <span className="font-medium text-slate-400">
                    {taskFilter.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {tasks.length === 0 ? (
          <div className="px-4 py-12 text-center sm:px-5">
            <p className="text-base font-medium text-slate-700">
              Your list is clear.
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Add a task above to start tracking work.
            </p>
          </div>
        ) : visibleTasks.length === 0 ? (
          <div className="px-4 py-12 text-center sm:px-5">
            <p className="text-base font-medium text-slate-700">
              No {filter} tasks.
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Change filters or add a new task.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-200">
            {visibleTasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center gap-3 px-4 py-4 sm:px-5"
              >
                <input
                  aria-label={`Mark ${task.title} as ${
                    task.completed ? "active" : "complete"
                  }`}
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  type="checkbox"
                  className="h-5 w-5 shrink-0 rounded border-slate-300 accent-blue-700"
                />
                <span
                  className={`min-w-0 flex-1 break-words text-base ${
                    task.completed
                      ? "text-slate-400 line-through"
                      : "text-slate-900"
                  }`}
                >
                  {task.title}
                </span>
                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  className="rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus:outline-none focus:ring-4 focus:ring-red-100"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
