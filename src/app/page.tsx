import { WelcomeCard } from "@/components/dashboard/welcome-card";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { SchedulePreview } from "@/components/dashboard/schedule-preview";
import { DiscountHighlights } from "@/components/dashboard/discount-highlights";
import { TrendingPosts } from "@/components/dashboard/trending-posts";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <WelcomeCard />
      <StatsCards />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SchedulePreview />
        <DiscountHighlights />
      </div>
      <TrendingPosts />
    </div>
  );
}
