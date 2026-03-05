import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { mockApplicants, mockJobs } from "@/data/mockJobs";
import { Users, TrendingUp, BarChart3, BriefcaseBusiness } from "lucide-react";

const HRAnalytics = () => {
  const analytics = {
    total: mockApplicants.length,
    shortlisted: mockApplicants.filter(a => a.status === "Shortlisted").length,
    avgScore: Math.round(mockApplicants.reduce((sum, a) => sum + a.matchScore, 0) / mockApplicants.length),
    openPositions: mockJobs.length,
  };

  return (
    <div className="min-h-screen">
      <div className="hero-gradient px-4 py-10 text-primary-foreground">
        <div className="container">
          <h1 className="mb-2 font-display text-3xl font-bold">Recruitment Analytics</h1>
          <p className="opacity-90">Insights and metrics from your applicant pool</p>
        </div>
      </div>

      <div className="container px-4 py-8 space-y-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { label: "Total Applicants", value: analytics.total, icon: Users, color: "text-primary" },
            { label: "Shortlisted", value: analytics.shortlisted, icon: TrendingUp, color: "text-success" },
            { label: "Avg. Match Score", value: `${analytics.avgScore}%`, icon: BarChart3, color: "text-info" },
            { label: "Open Positions", value: analytics.openPositions, icon: BriefcaseBusiness, color: "text-warning" },
          ].map((s) => (
            <Card key={s.label}>
              <CardContent className="flex items-center gap-3 p-4">
                <s.icon className={`h-8 w-8 ${s.color}`} />
                <div>
                  <div className="font-display text-2xl font-bold">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-display text-base">Applicants by Department</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {["Sales & Marketing", "Information Technology", "Manufacturing / Operations", "Finance & Administration", "Logistics & Supply Chain", "Health, Safety & Environment"].map((dept, i) => {
                const count = [1, 1, 1, 1, 1, 1][i];
                const percent = [17, 17, 17, 17, 17, 17][i];
                return (
                  <div key={dept} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="truncate">{dept}</span>
                      <span className="text-muted-foreground">{count}</span>
                    </div>
                    <Progress value={percent} className="h-2" />
                  </div>
                );
              })}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-display text-base">Top Skills in Applicant Pool</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {[
                  { skill: "Social Media Marketing", count: 3 },
                  { skill: "MS Excel", count: 4 },
                  { skill: "Machine Operation", count: 2 },
                  { skill: "React / Node.js", count: 2 },
                  { skill: "SAP", count: 3 },
                  { skill: "Quality Inspection", count: 2 },
                  { skill: "Team Leadership", count: 3 },
                  { skill: "Risk Assessment", count: 1 },
                  { skill: "Financial Reporting", count: 2 },
                ].map((s) => (
                  <Badge key={s.skill} variant="outline" className="gap-1 px-3 py-1.5">
                    {s.skill} <span className="text-primary font-bold">({s.count})</span>
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="font-display text-base">Match Score Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-4 text-center">
                {[
                  { range: "90-100%", count: 1, color: "bg-success" },
                  { range: "75-89%", count: 3, color: "bg-info" },
                  { range: "60-74%", count: 1, color: "bg-warning" },
                  { range: "Below 60%", count: 1, color: "bg-destructive" },
                ].map((bucket) => (
                  <div key={bucket.range} className="rounded-lg border p-4">
                    <div className={`mx-auto mb-2 h-3 w-3 rounded-full ${bucket.color}`} />
                    <div className="font-display text-xl font-bold">{bucket.count}</div>
                    <div className="text-xs text-muted-foreground">{bucket.range}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HRAnalytics;
