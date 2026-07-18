import { NavLink } from "react-router-dom";

const menus = [
  { name: "Dashboard", path: "/" },
  { name: "Upload", path: "/upload" },
  { name: "Queue", path: "/queue" },
  { name: "History", path: "/history" },
  { name: "Settings", path: "/settings" },
];

export default function Sidebar() {
  return (
    <div className="w-64 bg-slate-900 p-5">
      <h1 className="text-2xl font-bold mb-8">
        🚀 AutoShortsAI
      </h1>

      {menus.map((menu) => (
        <NavLink
          key={menu.name}
          to={menu.path}
          className={({ isActive }) =>
            `block p-3 rounded-lg mb-2 ${
              isActive
                ? "bg-blue-600"
                : "hover:bg-slate-700"
            }`
          }
        >
          {menu.name}
        </NavLink>
      ))}
    </div>
  );
}