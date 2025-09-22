import { Link, NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-full bg-gray-50 text-gray-900">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center gap-6">
          <Link to="/" className="text-xl font-semibold tracking-tight">
            REST Objects
          </Link>
          <nav className="ml-auto flex items-center gap-3 text-sm">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-3 py-2 rounded ${isActive ? "bg-gray-900 text-white" : "hover:bg-gray-100"}`
              }
              end
            >
              Inicio
            </NavLink>
            <NavLink
              to="/create"
              className={({ isActive }) =>
                `px-3 py-2 rounded ${isActive ? "bg-blue-600 text-white" : "bg-blue-600/90 text-white hover:bg-blue-600"}`
            }
            >
              Nuevo
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>

      
    </div>
  );
}


