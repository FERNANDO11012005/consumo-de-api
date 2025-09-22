import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="bg-white rounded shadow p-8 text-center">
        <h1 className="text-2xl font-semibold">Página no encontrada</h1>
        <p className="text-gray-600 mt-2">La ruta que buscas no existe.</p>
        <Link to="/" className="inline-block mt-4 px-4 py-2 bg-gray-900 text-white rounded">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}


