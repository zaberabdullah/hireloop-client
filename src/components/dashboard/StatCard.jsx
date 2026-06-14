import { Card } from "@heroui/react";

export const StatCard = ({ title, count, icon }) => {
  return (
    <Card className="p-6 bg-content1 border border-default-200 shadow-sm transition-transform hover:scale-[1.02]">
      <div className="flex flex-col gap-4">
        {/* Header/Icon Section */}
        <div className="flex items-center justify-between">
          <div className="p-2 rounded-lg bg-default-100 text-default-500">
            {icon}
          </div>
        </div>

        {/* Content Section */}
        <div>
          <p className="text-sm text-default-500 font-medium">{title}</p>
          <h3 className="text-3xl font-bold text-foreground mt-1">{count}</h3>
        </div>
      </div>
    </Card>
  );
};