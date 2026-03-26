import { currentUser } from "@/data/mock-data";

export function WelcomeCard() {
  return (
    <div className="rounded-xl bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
      <h1 className="text-2xl font-bold">Hi, {currentUser.name} 👋</h1>
      <p className="mt-1 text-blue-100">
        Welcome back! Here&apos;s what&apos;s happening today.
      </p>
    </div>
  );
}
