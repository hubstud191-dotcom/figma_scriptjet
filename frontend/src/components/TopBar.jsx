export default function Topbar() {
    return (
      <div className="flex justify-between items-center bg-white p-4 shadow">
        <h2 className="text-xl font-semibold">Dashboard</h2>
  
        <div className="flex items-center gap-4">
          <span className="text-gray-500">Shop karo !</span>
  
          <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
        </div>
      </div>
    );
  }
  