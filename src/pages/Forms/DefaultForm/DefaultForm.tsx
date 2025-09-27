
interface DefaultFormProps{
    categoryName: string
}

const DefaultForm = ({ categoryName }: DefaultFormProps) => {
  return (
     <div className="flex-1 bg-white p-6">
      <div className="max-w-2xl">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">{categoryName}</h2>
          <p className="text-sm text-gray-600">This form is coming soon...</p>
        </div>
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <p className="text-gray-500">Form for {categoryName} will be implemented here.</p>
        </div>
      </div>
    </div>
  )
}

export default DefaultForm