type ProblemCardProps = {
  title: string;
  severity: "HIGH" | "MEDIUM" | "LOW";
};

const severityStyles = {
  HIGH: "bg-red-50 text-red-600 border-red-200",
  MEDIUM: "bg-amber-50 text-amber-600 border-amber-200",
  LOW: "bg-gray-50 text-gray-600 border-gray-200",
};

export default function ProblemCard({ title, severity }: ProblemCardProps) {
  return (
    <div className="flex items-center justify-between bg-white border rounded-lg px-4 py-3 shadow-sm">
      <span className="text-gray-800 font-medium">{title}</span>
      <span
        className={`text-xs font-semibold px-2 py-1 rounded border ${severityStyles[severity]}`}
      >
        {severity}
      </span>
    </div>
  );
}