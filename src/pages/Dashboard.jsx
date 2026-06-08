import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchTasks();
  }, []);

  const getAuthHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  });

  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks/", {
        headers: getAuthHeader(),
      });

      const data = Array.isArray(response.data)
        ? response.data
        : response.data.results || [];

      setTasks(data);
    } catch (error) {
      console.error(error);
    }
  };

  const createTask = async () => {
    if (!title.trim()) return;

    try {
      await api.post(
        "/tasks/",
        {
          title,
          description,
          status: "pending",
        },
        {
          headers: getAuthHeader(),
        }
      );

      setTitle("");
      setDescription("");

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const updateTask = async (id) => {
    try {
      await api.patch(
        `/tasks/${id}/`,
        {
          status: "completed",
        },
        {
          headers: getAuthHeader(),
        }
      );

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}/`, {
        headers: getAuthHeader(),
      });

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ? true : task.status === filter;

    return matchesSearch && matchesFilter;
  });

  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-3xl font-bold text-blue-600">
            Task Manager
          </h1>

          <button
            onClick={logout}
            className="
            bg-red-500
            hover:bg-red-600
            hover:scale-105
            transition-all
            duration-300
            text-white
            px-5
            py-2
            rounded-lg
            "
          >
            Logout
          </button>

        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6">

        {/* Welcome */}
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-2xl font-bold">
            Welcome Back 👋
          </h2>

          <p className="text-gray-500 mt-2">
            Manage and track all your tasks efficiently.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">

          <div
            className="
            bg-white
            p-6
            rounded-2xl
            shadow-md
            hover:shadow-2xl
            hover:-translate-y-2
            transition-all
            duration-300
            cursor-pointer
            "
          >
            <h3 className="text-gray-500">
              Total Tasks
            </h3>

            <p className="text-4xl font-bold text-blue-600">
              {totalTasks}
            </p>
          </div>

          <div
            className="
            bg-white
            p-6
            rounded-2xl
            shadow-md
            hover:shadow-2xl
            hover:-translate-y-2
            transition-all
            duration-300
            cursor-pointer
            "
          >
            <h3 className="text-gray-500">
              Pending
            </h3>

            <p className="text-4xl font-bold text-yellow-500">
              {pendingTasks}
            </p>
          </div>

          <div
            className="
            bg-white
            p-6
            rounded-2xl
            shadow-md
            hover:shadow-2xl
            hover:-translate-y-2
            transition-all
            duration-300
            cursor-pointer
            "
          >
            <h3 className="text-gray-500">
              Completed
            </h3>

            <p className="text-4xl font-bold text-green-500">
              {completedTasks}
            </p>
          </div>

        </div>

        {/* Create Task */}
        <div className="bg-white p-6 rounded-2xl shadow-md mb-6">

          <h2 className="text-xl font-semibold mb-4">
            Create New Task
          </h2>

          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="
            w-full
            border
            p-3
            rounded-lg
            mb-4
            focus:ring-4
            focus:ring-blue-200
            outline-none
            transition-all
            "
          />

          <textarea
            placeholder="Task Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            rows="4"
            className="
            w-full
            border
            p-3
            rounded-lg
            mb-4
            focus:ring-4
            focus:ring-blue-200
            outline-none
            transition-all
            "
          />

          <button
            onClick={createTask}
            className="
            bg-blue-600
            hover:bg-blue-700
            hover:scale-105
            transition-all
            duration-300
            text-white
            px-5
            py-3
            rounded-lg
            "
          >
            Create Task
          </button>

        </div>

        {/* Search Filter */}
        <div className="bg-white p-4 rounded-2xl shadow mb-6 flex flex-col md:flex-row gap-4">

          <input
            type="text"
            placeholder="Search Tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
            flex-1
            border
            p-3
            rounded-lg
            focus:ring-4
            focus:ring-blue-200
            outline-none
            "
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border p-3 rounded-lg"
          >
            <option value="all">All Tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>

        </div>

        {/* Task List */}
        <div className="grid md:grid-cols-2 gap-6">

          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="
              bg-white
              p-5
              rounded-2xl
              shadow-md
              hover:shadow-2xl
              hover:-translate-y-1
              transition-all
              duration-300
              "
            >

              <div className="flex justify-between items-center">

                <h3 className="text-xl font-bold">
                  {task.title}
                </h3>

                <span
                  className={`px-3 py-1 rounded-full text-white text-sm ${
                    task.status === "completed"
                      ? "bg-green-500"
                      : "bg-yellow-500"
                  }`}
                >
                  {task.status}
                </span>

              </div>

              <p className="mt-3 text-gray-600">
                {task.description}
              </p>

              <div className="flex gap-2 mt-5">

                <button
                  onClick={() =>
                    updateTask(task.id)
                  }
                  className="
                  bg-green-500
                  hover:bg-green-600
                  hover:scale-105
                  transition-all
                  duration-300
                  text-white
                  px-4
                  py-2
                  rounded-lg
                  "
                >
                  Complete
                </button>

                <button
                  onClick={() =>
                    deleteTask(task.id)
                  }
                  className="
                  bg-red-500
                  hover:bg-red-600
                  hover:scale-105
                  transition-all
                  duration-300
                  text-white
                  px-4
                  py-2
                  rounded-lg
                  "
                >
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Dashboard;