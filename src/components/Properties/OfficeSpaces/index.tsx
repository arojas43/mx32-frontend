import React from 'react'

const OfficeSpaces: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Espacios de Oficina</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Espacios de oficina en desarrollo</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Esta sección está en desarrollo. Próximamente podrás ver información sobre espacios de oficina.
          </p>
        </div>
      </div>
    </div>
  )
}

export default OfficeSpaces
