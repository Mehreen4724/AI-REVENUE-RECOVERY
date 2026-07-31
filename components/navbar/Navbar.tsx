export default function Navbar() {
  return (
    <div className="w-full h-14 bg-white border-b flex items-center justify-between px-6">
      <span className="font-semibold">Dashboard</span>
      <select className="border rounded px-2 py-1 text-sm">
        <option>Demo Fashion Store</option>
      </select>
    </div>
  );
}