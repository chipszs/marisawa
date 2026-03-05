import { useState } from "react";
import { Upload, FileText, CheckCircle2, Clock, XCircle, ChevronDown, User, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Textarea } from "@/components/ui/textarea";
import { mockJobs, departments } from "@/data/mockJobs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";

const statusConfig = {
  submitted: { label: "Submitted", icon: CheckCircle2, variant: "info" },
  "under-review": { label: "Under Review", icon: Clock, variant: "warning" },
  shortlisted: { label: "Shortlisted", icon: CheckCircle2, variant: "success" },
  "not-selected": { label: "Not Selected", icon: XCircle, variant: "destructive" },
};

const ApplicantPortal = () => {
  const [selectedJob, setSelectedJob] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [isGeneralApplication, setIsGeneralApplication] = useState(false);
  const { isLoggedIn } = useAuth();

  const mockApplication = {
    status: "under-review",
    appliedFor: "Systems Developer",
    department: "Information Technology",
    submittedDate: "Feb 22, 2026",
    matchScore: 85,
  };

  const statusInfo = statusConfig[mockApplication.status];

  return (
    <div className="min-h-screen">
      <div className="hero-gradient px-4 py-10 text-primary-foreground">
        <div className="container">
          <h1 className="mb-2 font-display text-3xl font-bold">Applicant Portal</h1>
          <p className="opacity-90">Submit your application and track your status</p>
        </div>
      </div>

      <div className="container px-4 py-8">
        <Tabs defaultValue="apply" className="space-y-6">
          <TabsList className={`grid w-full max-w-md ${isLoggedIn ? 'grid-cols-2' : 'grid-cols-1'}`}>
            <TabsTrigger value="apply">New Application</TabsTrigger>
            {isLoggedIn && <TabsTrigger value="status">Track Status</TabsTrigger>}
          </TabsList>

          <TabsContent value="apply" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-display flex items-center gap-2">
                  <Upload className="h-5 w-5 text-primary" /> Step 1: Upload Resume
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border-2 border-dashed border-border p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
                  <p className="font-medium">Drop your resume here or click to browse</p>
                  <p className="mt-1 text-sm text-muted-foreground">Supports PDF, DOCX, TXT (Max 5MB)</p>
                  <Button variant="outline" size="sm" className="mt-4" onClick={() => setResumeFile("resume_maria_santos.pdf")}>
                    Select File
                  </Button>
                </div>
                {resumeFile && (
                  <div className="flex items-center gap-2 rounded-md bg-accent p-3">
                    <FileText className="h-4 w-4 text-accent-foreground" />
                    <span className="text-sm font-medium">{resumeFile}</span>
                    <Badge variant="success" className="ml-auto">Uploaded</Badge>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-display flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" /> Step 2: Choose Application Type
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border bg-muted/30 p-4">
                  <div>
                    <p className="font-medium text-sm">General Application</p>
                    <p className="text-xs text-muted-foreground">
                      Submit your resume without choosing a specific position. Our AI will match you to the best-fit roles.
                    </p>
                  </div>
                  <Switch checked={isGeneralApplication} onCheckedChange={setIsGeneralApplication} />
                </div>

                {!isGeneralApplication && (
                  <div>
                    <label className="mb-1 block text-sm font-medium">Select Position</label>
                    <Select value={selectedJob} onValueChange={setSelectedJob}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a position to apply for" />
                      </SelectTrigger>
                      <SelectContent className="bg-card">
                        {mockJobs.map((j) => (
                          <SelectItem key={j.id} value={j.id}>{j.title} – {j.department}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {isGeneralApplication && (
                  <div className="rounded-lg border border-primary/20 bg-accent/30 p-4">
                    <p className="text-sm text-muted-foreground">
                      ✨ Your resume will be analyzed by our AI and matched against all open positions. You'll be notified if you're a match for any role.
                    </p>
                  </div>
                )}

                <Collapsible open={formOpen} onOpenChange={setFormOpen}>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-2 text-primary">
                      {formOpen ? "Hide" : "Show"} Application Form (AI Pre-filled)
                      <ChevronDown className={`h-4 w-4 transition-transform ${formOpen ? "rotate-180" : ""}`} />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-4 space-y-4">
                    <p className="text-xs text-muted-foreground italic">
                      Fields below are auto-populated from your resume by our AI. Review and edit as needed.
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 flex items-center gap-1 text-sm font-medium"><User className="h-3 w-3" /> Full Name</label>
                        <Input defaultValue="Maria Clara Santos" />
                      </div>
                      <div>
                        <label className="mb-1 flex items-center gap-1 text-sm font-medium"><Mail className="h-3 w-3" /> Email</label>
                        <Input defaultValue="maria.santos@email.com" />
                      </div>
                      <div>
                        <label className="mb-1 flex items-center gap-1 text-sm font-medium"><Phone className="h-3 w-3" /> Phone</label>
                        <Input defaultValue="+63 917 123 4567" />
                      </div>
                      <div>
                        <label className="mb-1 flex items-center gap-1 text-sm font-medium"><MapPin className="h-3 w-3" /> Location</label>
                        <Input defaultValue="Quezon City, Metro Manila" />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium">Education</label>
                      <Input defaultValue="BS Marketing – De La Salle University, 2022" />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium">Work Experience</label>
                      <Textarea defaultValue="3 years as Marketing Coordinator at a construction materials company in Pasig City." rows={3} />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium">Skills (extracted)</label>
                      <div className="flex flex-wrap gap-2">
                        {["Social Media Marketing", "Adobe Creative Suite", "Content Writing", "Market Research", "Google Analytics"].map((s) => (
                          <Badge key={s} variant="secondary">{s}</Badge>
                        ))}
                      </div>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                <Button className="mt-4 gap-2 font-semibold" disabled={!isGeneralApplication && !selectedJob}>
                  <CheckCircle2 className="h-4 w-4" /> {isGeneralApplication ? "Submit General Application" : "Submit Application"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {isLoggedIn && (
            <TabsContent value="status">
              <Card>
                <CardHeader>
                  <CardTitle className="font-display">Application Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg border bg-muted/50 p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <statusInfo.icon className="h-6 w-6 text-primary" />
                      <div>
                        <h3 className="font-display font-semibold">{mockApplication.appliedFor}</h3>
                        <p className="text-sm text-muted-foreground">{mockApplication.department}</p>
                      </div>
                      <Badge variant={statusInfo.variant} className="ml-auto">{statusInfo.label}</Badge>
                    </div>
                    <div className="grid gap-3 text-sm sm:grid-cols-3">
                      <div>
                        <span className="text-muted-foreground">Submitted:</span>
                        <p className="font-medium">{mockApplication.submittedDate}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Match Score:</span>
                        <p className="font-display text-lg font-bold text-primary">{mockApplication.matchScore}%</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Next Step:</span>
                        <p className="font-medium">Awaiting HR review</p>
                      </div>
                    </div>
                    <div className="mt-6">
                      <div className="flex items-center gap-2">
                        {["Submitted", "Under Review", "Shortlisted", "Interview"].map((step, i) => (
                          <div key={step} className="flex items-center gap-2 flex-1">
                            <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                              i <= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                            }`}>
                              {i + 1}
                            </div>
                            <span className={`hidden text-xs sm:block ${i <= 1 ? "font-medium" : "text-muted-foreground"}`}>{step}</span>
                            {i < 3 && <div className={`h-0.5 flex-1 ${i < 1 ? "bg-primary" : "bg-border"}`} />}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
};

export default ApplicantPortal;
