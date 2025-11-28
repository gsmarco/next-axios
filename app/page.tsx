"use client";

import { useEffect, useState } from "react";
import { client, ResponseAPI } from "@/lib/client";
import Pagination from "../components/Pagination";

export default function Home() {
  // Inicializa el arreglo todos
  const [todos, setTodos] = useState<ResponseAPI[]>([]);

  // Establecemos el numero de la página actual
  const [currentPage, setCurrentPage] = useState(1);

  // Definimos el numero de registros por página
  const limit = 10;

  // Obtenemos el numero total de registros
  const [totalItems, setTotalItems] = useState(0);

  // Obtenemos el numero total de páginas
  const [totalPages, setTotalPages] = useState(1);

  // Obtener TOTAL de registros automáticamente
  const fetchTotalItems = async () => {
    const res = await client.get("");
    const count = res.data.length;

    setTotalItems(count);
    // <-- Calcula el número total de páginas y actualiza la variable totalPages
    setTotalPages(Math.ceil(count / limit)); 
  };

  // Obtener datos paginados
  const fetchData = async (page: number) => {
    try {
      const start = (page - 1) * limit;
      // Utilizamos el objeto Axios client creado en lib/client.ts
      const res = await client.get(`?_start=${start}&_limit=${limit}`);

      // Se actualiza el arreglo "Todos"
      setTodos(res.data);
    } catch (error) {
      console.error("Error al obtener datos:", error); // Muestra mensaje de error
    }
  };

  // Se ejecuta SOLO una vez para obtener el total
  useEffect(() => {
    fetchTotalItems();
  }, []);

  // Se ejecuta cada vez que cambia la página
  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage]);

  // Se renderiza la página principal
  return (
    <main className="p-2">
      <h1 className="text-3xl font-bold text-center mb-10">
        Optativa: Tópicos selectos de entornos de desarrollo
      </h1>

      <h2 className="text-3xl font-bold text-center mb-10">
        Producto integrador: Obtención de datos con Next y Axios mediante la API "https://jsonplaceholder.typicode.com/todos"
      </h2>

      {/* TABLA */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden">
          <thead className="bg-green-600">
            <tr>
              <th className="px-4 py-2 border">ID</th>
              <th className="px-4 py-2 border">Título</th>
              <th className="px-4 py-2 border">Completado</th>
            </tr>
          </thead>

          <tbody>
            {todos.map((todo) => (
              <tr key={todo.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{todo.id}</td>
                <td className="px-4 py-2 border">{todo.title}</td>
                <td
                  className={`px-12 py-2 border font-semibold ${
                    todo.completed ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {todo.completed ? "Sí" : "No"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </main>
  );
}
