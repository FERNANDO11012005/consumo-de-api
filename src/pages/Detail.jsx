import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchObjectById } from "../api/client";
import SmartImage from "../components/SmartImage.jsx";

export default function DetailPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Función para eliminar claves (profundamente) antes de mostrar
  function omitKeysDeep(obj, keysToOmit = []) {
    if (Array.isArray(obj)) return obj.map(item => omitKeysDeep(item, keysToOmit));
    if (obj && typeof obj === "object") {
      return Object.fromEntries(
        Object.entries(obj)
          .filter(([k]) => !keysToOmit.includes(k))
          .map(([k, v]) => [k, omitKeysDeep(v, keysToOmit)])
      );
    }
    return obj;
  }

  const hiddenKeys = ["color", "capacity"];

  useEffect(() => {
    let isActive = true;
    (async () => {
      setLoading(true);
      setError("");
      try {
        const result = await fetchObjectById(id);
        if (isActive) setData(result);
      } catch (_) {
        setError("No se pudo cargar el detalle");
      } finally {
        setLoading(false);
      }
    })();
    return () => {
      isActive = false;
    };
  }, [id]);

  // Actualizar título cuando cambie el nombre del objeto
  useEffect(() => {
    document.title = data?.name ? `${data.name} · REST Objects` : `Detalle · REST Objects`;
  }, [data?.name]);

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-4">
        <Link to="/" className="text-blue-600">← Volver</Link>
        <h1 className="text-xl font-semibold">Objeto #{id}</h1>
      </div>
      {loading && <div className="bg-white rounded shadow p-6">Cargando...</div>}
      {error && (
        <div className="bg-red-50 text-red-700 border border-red-200 rounded p-3 mb-4">
          {error}
        </div>
      )}
      {data && (
        <div className="bg-white rounded shadow overflow-hidden">
          <SmartImage name={data.name} seed={data.id} objectLike={data} alt={data.name} className="w-full h-56 object-cover" />
          <div className="p-4">
            <div className="flex items-start gap-2">
              <h2 className="font-medium text-lg flex-1">{data.name}</h2>
              <span className="text-xs text-gray-500">ID: {data.id}</span>
            </div>
            <pre className="text-xs bg-gray-100 mt-3 p-2 rounded overflow-auto">
{JSON.stringify(omitKeysDeep(data.data ?? {}, hiddenKeys), null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}


