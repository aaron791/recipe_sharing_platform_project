export default function Loading() {
  return (
    <div className="mx-auto py-8 max-w-6xl">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden min-h-screen">
        <div className="relative w-full h-96 animate-pulse">
          <div className="bg-gray-300 h-full"></div>
          <div className="absolute inset-0  opacity-50"></div>
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-black max-w-md rounded-lg shadow-lg mx-10 my-10 bg-opacity-80">
            <div className="bg-gray-400 h-8 w-3/4 mb-4"></div>
            <div className="bg-gray-400 h-4 w-1/2 mb-2"></div>
            <div className="bg-gray-400 h-4 w-2/3"></div>
          </div>
        </div>

        <div className="p-6 flex flex-row">
          <div className="mb-8 flex-1">
            <div className="bg-gray-400 h-8 w-1/2 mb-4 animate-pulse"></div>
            <div className="space-y-2">
              <div className="bg-gray-400 h-4 w-3/4 animate-pulse"></div>
              <div className="bg-gray-400 h-4 w-2/3 animate-pulse"></div>
              <div className="bg-gray-400 h-4 w-4/5 animate-pulse"></div>
              <div className="bg-gray-400 h-4 w-3/4 animate-pulse"></div>
              <div className="bg-gray-400 h-4 w-1/2 animate-pulse"></div>
            </div>
          </div>
          <div className="flex-1">
            <div className="bg-gray-400 h-8 w-1/2 mb-4  animate-pulse"></div>
            <div className="space-y-2">
              <div className="bg-gray-400 h-4 w-3/4 animate-pulse"></div>
              <div className="bg-gray-400 h-4 w-2/3 animate-pulse"></div>
              <div className="bg-gray-400 h-4 w-4/5 animate-pulse"></div>
              <div className="bg-gray-400 h-4 w-3/4 animate-pulse"></div>
              <div className="bg-gray-400 h-4 w-1/2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
