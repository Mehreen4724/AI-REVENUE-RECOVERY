type StatCardProps = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
};

export default function StatCard({ label, value, change, trend }: StatCardProps) {
  const isUp = trend === "up";

  return (
    <div className="bg-white rounded-lg shadow-sm border-l-4 border-teal-500 p-5 flex-1">
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <div className="flex items-end justify-between mt-2">
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        <span
          className={`text-sm font-semibold flex items-center gap-1 ${
            isUp ? "text-teal-600" : "text-red-500"
          }`}
        >
          {isUp ? "↑" : "↓"} {change}
        </span>
      </div>
    </div>
  );
}