export default function SummaryCards({ orders }) {
    const total = orders.length;
    const pending = orders.filter((o) => o.status === "Pending").length;
    const completed = orders.filter((o) => o.status === "Completed").length;
    const cancelled = orders.filter((o) => o.status === "Cancelled").length;
  
    const card = (title, value) => (
      <div className="bg-white p-6 rounded-xl shadow-sm flex-1">
        <p className="text-gray-500 text-sm">{title}</p>
        <h2 className="text-2xl font-semibold mt-2">{value}</h2>
      </div>
    );
  
    return (
      <div className="grid grid-cols-4 gap-4 mb-6">
        {card("All Orders", total)}
        {card("Pending", pending)}
        {card("Completed", completed)}
        {card("Cancelled", cancelled)}
      </div>
    );
  }
  