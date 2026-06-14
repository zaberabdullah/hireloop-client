import { StatCard } from "./StatCard";


export const DashboardStats = ({ statsData = [] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((stat, index) => (
        <StatCard key={index} title={stat.title} count={stat.count} icon={stat.icon} />
      ))}
    </div>
  );
};
