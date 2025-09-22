import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { createObject, fetchObjectById, updateObject } from "../api/client";

function parseJsonSafe(value) {
  try {
    return value ? JSON.parse(value) : {};
  } catch (_) {
    return null;
  }
}

export default function EditPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [name, setName] = useState("");
  const [dataText, setDataText] = useState("{}");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = isEdit ? "Editar · REST Objects" : "Crear · REST Objects";
    if (!isEdit) return;
    (async () => {
      setLoading(true);
      setError("");
      try {
        const obj = await fetchObjectById(id);
        setName(obj?.name ?? "");
        setDataText(JSON.stringify(obj?.data ?? {}, null, 2));
      } catch (_) {
        setError("No se pudo cargar el objeto");
      } finally {
        setLoading(false);
      }
    })();
  }, [id, isEdit]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const dataObj = parseJsonSafe(dataText);
    if (dataObj === null) {
      setError("JSON inválido en el campo Data");
      return;
    }
    setLoading(true);
    try {
      if (isEdit) {
        await updateObject(id, { name, data: dataObj });
        navigate(`/objects/${id}`);
      } else {
        const created = await createObject({ name, data: dataObj });
        navigate(`/objects/${created.id}`);
      }
    } catch (_) {
      setError("No se pudo guardar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-4">
        <Link to="/" className="text-blue-600">← Volver</Link>
        <h1 className="text-xl font-semibold">
          {isEdit ? "Editar Objeto" : "Crear Objeto"}
        </h1>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 border border-red-200 rounded p-3 mb-4">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="bg-white rounded shadow p-4 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Nombre</label>
          <input
            className="border rounded px-3 py-2 w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre del objeto"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Data (JSON)</label>
          <textarea
            className="border rounded px-3 py-2 w-full font-mono text-sm h-56"
            value={dataText}
            onChange={(e) => setDataText(e.target.value)}
            placeholder={'{\n  "color": "Purple"\n}'}
          />
          <p className="text-xs text-gray-500 mt-1">Pega un JSON válido. Se guardará tal cual.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
          >
            {isEdit ? "Guardar" : "Crear"}
          </button>
          <Link
            to={isEdit ? `/objects/${id}` : "/"}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}


