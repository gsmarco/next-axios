"use client";

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: Props) {
  return (
    <div className="flex gap-3 justify-center mt-6">

      {/* Primer página */}
      <button
        className="px-4 py-2 bg-orange-300 rounded hover:bg-gray-300 disabled:opacity-50"
        disabled={currentPage === 1} // botón deshabilitado si la página actual = 1
        onClick={() => onPageChange(1)}
      >
        Primero
      </button>

      {/* Página anterior */}
      <button
        className="px-4 py-2 bg-green-300 rounded hover:bg-gray-300 disabled:opacity-50"
        disabled={currentPage === 1} // botón deshabilitado si la página actual = 1
        onClick={() => onPageChange(currentPage - 1)}
      >
        Anterior
      </button>

      {/* Indicadores de página */}
      <span className="px-4 py-2 bg-gray-200 rounded font-semibold">
        {currentPage} / {totalPages}
      </span>

      {/* Página siguiente */}
      <button
        className="px-4 py-2 bg-red-200 rounded hover:bg-gray-300 disabled:opacity-50"
        disabled={currentPage === totalPages}  // botón deshabilitado si la página actual = totalPages
        onClick={() => onPageChange(currentPage + 1)}
      >
        Siguiente
      </button>

      {/* ültima página */}
      <button
        className="px-4 py-2 bg-blue-300 rounded hover:bg-gray-300 disabled:opacity-50"
        disabled={currentPage === totalPages}  // botón deshabilitado si la página actual = totalPages
        onClick={() => onPageChange(totalPages)}
      >
        Último
      </button>
    </div>
  );
}
