import { StatCard } from "@/components/dashboard/stat-card";
import { RecoveryProgressCard } from "@/components/dashboard/recovery-progress-card";
import { MilestoneCard } from "@/components/dashboard/milestone-card";
import { TodaysPromiseCard } from "@/components/dashboard/todays-promise-card";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Your Dashboard</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Days sober" value="0" />
        <StatCard label="Check-ins" value="0" />
        <StatCard label="Journal entries" value="0" />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <RecoveryProgressCard sobrietyStartDate={null} goalDays={90} />
        <TodaysPromiseCard affirmation="Every day is a new beginning." />
      </div>
      <MilestoneCard currentDays={0} />
    </div>
  );
}
