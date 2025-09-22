import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { deleteObject, fetchObjects } from "../api/client";
import SmartImage from "../components/SmartImage.jsx";
import Modal from "../components/Modal.jsx";
import Spinner from "../components/Spinner.jsx";
import { CardSkeleton } from "../components/Skeleton.jsx";

export default function ListPage() {
  const [objects, setObjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [pendingDelete, setPendingDelete] = useState(null);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchObjects(query.trim() || undefined);
      setObjects(Array.isArray(data) ? data : [data]);
    } catch (err) {
      setError("No se pudo cargar los objetos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = "Listado · REST Objects";
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    if (!query) return objects;
    const q = query.toLowerCase();
    return objects.filter((o) =>
      `${o.id} ${o.name} ${JSON.stringify(o.data ?? {})}`
        .toLowerCase()
        .includes(q)
    );
  }, [objects, query]);

  const onDelete = async (id) => {
    setPendingDelete({ id });
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    try {
      await deleteObject(pendingDelete.id);
      setObjects((prev) => prev.filter((o) => o.id !== pendingDelete.id));
      setPendingDelete(null);
    } catch (_) {
      alert("Error eliminando");
    }
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <input
          className="border rounded px-3 py-2 w-full md:w-80"
          placeholder="Buscar..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="px-3 py-2 bg-gray-900 text-white rounded" onClick={load}>
          Buscar
        </button>
        <Link to="/create" className="px-3 py-2 bg-blue-600 text-white rounded">
          Nuevo
        </Link>
      </div>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      )}
      {error && (
        <div className="bg-red-50 text-red-700 border border-red-200 rounded p-3 mb-4">
          {error}
        </div>
      )}
      {!loading && !error && filtered.length === 0 && (
        <div className="bg-white rounded shadow p-6 text-gray-600">No hay resultados</div>
      )}
      {!loading && !error && filtered.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((o) => (
            <div key={o.id} className="bg-white rounded shadow overflow-hidden">
              <SmartImage name={o.name} seed={o.id} objectLike={o} alt={o.name} className="w-full h-40 object-cover" />
              <div className="p-4">
                <div className="flex items-start gap-2">
                <h2 className="font-medium text-lg flex-1">{o.name}</h2>
                <span className="text-xs text-gray-500">ID: {o.id}</span>
                </div>
                <pre className="text-xs bg-gray-100 mt-3 p-2 rounded overflow-auto max-h-40">
{JSON.stringify(o.data ?? {}, null, 2)}
                </pre>
                <div className="mt-3 flex gap-2">
                  <Link
                    to={`/objects/${o.id}`}
                    className="px-3 py-1.5 text-sm bg-gray-800 text-white rounded"
                  >
                    Ver
                  </Link>
                  <Link
                    to={`/edit/${o.id}`}
                    className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded"
                  >
                    Editar
                  </Link>
                  <button
                    onClick={() => onDelete(o.id)}
                    className="px-3 py-1.5 text-sm bg-red-600 text-white rounded"
                  >
                    {pendingDelete?.id === o.id ? (
                      <span className="inline-flex items-center gap-2"><Spinner className="h-4 w-4" /> Eliminando</span>
                    ) : (
                      "Eliminar"
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(pendingDelete)}
        title="Confirmar eliminación"
        onClose={() => setPendingDelete(null)}
        actions={(
          <>
            <button className="px-3 py-2 bg-gray-200 rounded" onClick={() => setPendingDelete(null)}>
              Cancelar
            </button>
            <button className="px-3 py-2 bg-red-600 text-white rounded" onClick={confirmDelete}>
              Eliminar
            </button>
          </>
        )}
      >
        ¿Seguro que deseas eliminar este objeto? Esta acción no se puede deshacer.
      </Modal>
    </div>
  );
}


