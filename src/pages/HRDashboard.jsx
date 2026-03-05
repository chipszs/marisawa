import { useState } from "react";
import { Users, BriefcaseBusiness, TrendingUp, Search, ChevronDown, BarChart3, Eye, CalendarClock, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { mockApplicants, departments, mockJobs } from "@/data/mockJobs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const statusVariant = (s) => {
  switch (s) {
    case "Shortlisted": return "success";
    case "Under Review": return "warning";
    case "Not Selected": return "destructive";
    default: return "secondary";
  }
};

const HRDashboard = () => {
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [expandedId, setExpandedId] = useState(null);

  const filtered = mockApplicants.filter((a) => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.appliedFor.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === "all" || a.department === deptFilter;
    const matchType = typeFilter === "all" || a.applicationType === typeFilter;
    return matchSearch && matchDept && matchType;
  });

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
          <h1 className="mb-2 font-display text-3xl font-bold">Applicant Management</h1>
          <p className="opacity-90">Review, screen, and manage all applicants</p>
        </div>
      </div>

      <div className="container px-4 py-8">
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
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

        <div className="flex flex-wrap gap-3 mb-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search applicants..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <Select value={deptFilter} onValueChange={setDeptFilter}>
            <SelectTrigger className="w-[220px]">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent className="bg-card">
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map((d) => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Application Type" />
            </SelectTrigger>
            <SelectContent className="bg-card">
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="specific">Specific Position</SelectItem>
              <SelectItem value="general">General Application</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          {filtered.map((applicant) => (
            <Collapsible
              key={applicant.id}
              open={expandedId === applicant.id}
              onOpenChange={(open) => setExpandedId(open ? applicant.id : null)}
            >
              <div className="rounded-xl border bg-card overflow-hidden">
                <CollapsibleTrigger asChild>
                  <button className="flex w-full items-center gap-4 p-4 text-left hover:bg-muted/50 transition-colors">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent font-display font-bold text-accent-foreground">
                      {applicant.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold truncate">{applicant.name}</h3>
                        <Badge variant={statusVariant(applicant.status)} className="shrink-0">{applicant.status}</Badge>
                        {applicant.applicationType === "general" && (
                          <Badge variant="outline" className="shrink-0 text-xs border-primary/30 text-primary">General</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">
                        Preferred: {applicant.preferredPosition} · {applicant.department !== "—" ? applicant.department : "Open to any"}
                      </p>
                    </div>
                    <div className="hidden items-center gap-3 sm:flex">
                      <div className="text-right">
                        <div className="font-display text-lg font-bold text-primary">{applicant.matchScore}%</div>
                        <div className="text-[10px] text-muted-foreground">Best Match</div>
                      </div>
                      <Progress value={applicant.matchScore} className="w-20 h-2" />
                    </div>
                    <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${expandedId === applicant.id ? "rotate-180" : ""}`} />
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="border-t bg-muted/30 p-4 space-y-4">
                    <div className="grid gap-3 text-sm sm:grid-cols-3">
                      <div>
                        <span className="text-muted-foreground">Email:</span>
                        <p className="font-medium">{applicant.email}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Education:</span>
                        <p className="font-medium">{applicant.education}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Submitted:</span>
                        <p className="font-medium">{applicant.submittedDate}</p>
                      </div>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Experience:</span>
                      <p className="text-sm font-medium">{applicant.experience}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Skills:</span>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {applicant.skills.map((s) => (
                          <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg border bg-card p-3">
                      <p className="text-sm font-semibold mb-2">📊 Matched Positions</p>
                      <div className="space-y-2">
                        {applicant.matchedJobs.map((job) => (
                          <div key={job.title} className="flex items-center justify-between text-sm">
                            <span>{job.title}</span>
                            <div className="flex items-center gap-2">
                              <Progress value={job.score} className="w-16 h-1.5" />
                              <span className={`font-display font-bold text-xs ${job.score >= 75 ? "text-success" : job.score >= 60 ? "text-warning" : "text-muted-foreground"}`}>
                                {job.score}%
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" className="gap-1"><Eye className="h-3 w-3" /> Full Profile</Button>
                        </DialogTrigger>
                        <DialogContent className="bg-card max-w-lg max-h-[85vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="font-display">{applicant.name}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Badge variant={statusVariant(applicant.status)}>{applicant.status}</Badge>
                                {applicant.applicationType === "general" && (
                                  <Badge variant="outline" className="border-primary/30 text-primary">General Application</Badge>
                                )}
                              </div>
                              <div className="text-right">
                                <span className="font-display text-2xl font-bold text-primary">{applicant.matchScore}%</span>
                                <span className="ml-1 text-sm text-muted-foreground">best match</span>
                              </div>
                            </div>
                            <div className="space-y-2 text-sm">
                              <p><strong>Preferred Position:</strong> {applicant.preferredPosition}</p>
                              <p><strong>Department:</strong> {applicant.department}</p>
                              <p><strong>Email:</strong> {applicant.email}</p>
                              <p><strong>Education:</strong> {applicant.education}</p>
                              <p><strong>Experience:</strong> {applicant.experience}</p>
                            </div>
                            <div>
                              <strong className="text-sm">Skills:</strong>
                              <div className="mt-1 flex flex-wrap gap-1">
                                {applicant.skills.map((s) => (
                                  <Badge key={s} variant="secondary">{s}</Badge>
                                ))}
                              </div>
                            </div>

                            <div className="rounded-lg border p-3">
                              <p className="text-sm font-semibold mb-2">📊 All Matched Positions</p>
                              <div className="space-y-2">
                                {applicant.matchedJobs.map((job) => (
                                  <div key={job.title} className="flex items-center justify-between text-sm">
                                    <span>{job.title}</span>
                                    <Badge variant={job.score >= 75 ? "success" : job.score >= 60 ? "warning" : "secondary"}>
                                      {job.score}%
                                    </Badge>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="rounded-lg bg-accent/50 p-3">
                              <p className="text-sm font-semibold text-accent-foreground mb-1">📝 Why is this applicant suitable?</p>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {applicant.suitabilityReason}
                              </p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline" className="gap-1">
                            <FileText className="h-3 w-3" /> View Resume
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-card max-w-md">
                          <DialogHeader>
                            <DialogTitle className="font-display">Resume</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="flex items-center gap-3 rounded-lg border bg-muted/50 p-4">
                              <FileText className="h-8 w-8 text-primary" />
                              <div className="flex-1">
                                <p className="font-medium text-sm">{applicant.resumeFile}</p>
                                <p className="text-xs text-muted-foreground">Uploaded {applicant.submittedDate}</p>
                              </div>
                            </div>
                            <div className="rounded-lg border bg-muted/30 p-6 text-center">
                              <FileText className="mx-auto mb-3 h-12 w-12 text-muted-foreground/50" />
                              <p className="text-sm text-muted-foreground">Resume preview</p>
                              <p className="text-xs text-muted-foreground mt-1">(PDF viewer will be available when connected to backend)</p>
                            </div>
                            <Button variant="outline" className="w-full gap-2">
                              <FileText className="h-4 w-4" /> Download Resume
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline" className="gap-1">
                            <CalendarClock className="h-3 w-3" /> Schedule Interview
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-card max-w-md">
                          <DialogHeader>
                            <DialogTitle className="font-display">Schedule Interview</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <p className="text-sm text-muted-foreground">
                              Schedule an interview for <strong>{applicant.name}</strong> — {applicant.preferredPosition}
                            </p>
                            <div className="space-y-2">
                              <Label>Date</Label>
                              <Input type="date" />
                            </div>
                            <div className="space-y-2">
                              <Label>Time</Label>
                              <Input type="time" />
                            </div>
                            <div className="space-y-2">
                              <Label>Interview Type</Label>
                              <Select defaultValue="online">
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-card">
                                  <SelectItem value="online">Online (Google Meet)</SelectItem>
                                  <SelectItem value="onsite">On-site (Mariwasa Office)</SelectItem>
                                  <SelectItem value="phone">Phone Screening</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label>Notes (optional)</Label>
                              <Textarea placeholder="Any additional instructions..." />
                            </div>
                            <Button className="w-full gap-2">
                              <CalendarClock className="h-4 w-4" /> Confirm Schedule
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button size="sm" variant="outline">Shortlist</Button>
                      <Button size="sm" variant="ghost" className="text-destructive">Reject</Button>
                    </div>
                  </div>
                </CollapsibleContent>
              </div>
            </Collapsible>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HRDashboard;
