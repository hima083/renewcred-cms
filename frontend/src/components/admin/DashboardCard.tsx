type DashboardCardProps = {
  title: string;
  value: number | string;
  color?: string;
};

export default function DashboardCard({
  title,
  value,
  color = "bg-blue-600",
}: DashboardCardProps) {
  return (
    <div
      className={`${color} text-white rounded-xl shadow-lg p-6 min-w-[220px]`}
    >
      <h3 className="text-sm uppercase tracking-wide opacity-80">
        {title}
      </h3>

      <p className="text-4xl font-bold mt-3">
        {value}
      </p>
    </div>
  );
}