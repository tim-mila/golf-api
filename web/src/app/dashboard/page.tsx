import { auth0 } from "@/lib/auth0";
import { redirect } from "next/navigation";
import HandicapIndex from "@/lib/components/handicap-index/handicap-index";
import SeasonSummary from "@/lib/components/season-summary/season-summary";
import RoundsList from "@/lib/components/rounds-list/rounds-list";
import Card from "@/lib/components/card/card";

export default async function Dashboard() {
  const session = await auth0.getSession();

  if (!session) {
    redirect("/auth/login?returnTo=/dashboard");
  }

  return (
    <main className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-6 p-8">
      <Card subtitle="Handicap Index">
        <HandicapIndex />
      </Card>
      <Card subtitle="Season Summary">
        <SeasonSummary />
      </Card>
      <Card props={{ className: "md:col-span-2" }} subtitle="Rounds List">
        <RoundsList />
      </Card>
    </main>
  );
}
