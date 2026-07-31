const menuItems = [
  "Overview",
  "Revenue",
  "Orders",
  "Customers",
  "Problems",
  "AI",
];

export default function Sidebar() {
  return (
    <div className="w-56 h-screen bg-gray-900 text-white p-4">
      <h2 className="text-xl font-bold mb-6">AI Revenue Recovery</h2>
      <ul className="space-y-3">
        {menuItems.map((item) => (
          <li
            key={item}
            className="cursor-pointer hover:text-blue-400 transition"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}