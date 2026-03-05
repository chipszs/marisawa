import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, Banknote, Clock, GraduationCap, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockJobs } from "@/data/mockJobs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const JobDetail = () => {
  const { id } = useParams();
  const job = mockJobs.find((j) => j.id === id);

  if (!job) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold">Job Not Found</h2>
          <Link to="/jobs" className="mt-4 inline-block text-primary hover:underline">← Back to Jobs</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="hero-gradient px-4 py-10 text-primary-foreground">
        <div className="container max-w-3xl">
          <Link to="/jobs" className="mb-4 inline-flex items-center gap-1 text-sm opacity-80 hover:opacity-100">
            <ArrowLeft className="h-4 w-4" /> All Jobs
          </Link>
          <h1 className="mb-2 font-display text-3xl font-bold">{job.title}</h1>
          <p className="mb-4 text-lg opacity-90">{job.department}</p>
          <div className="flex flex-wrap gap-3 text-sm opacity-90">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{job.location}</span>
            <span className="flex items-center gap-1"><Banknote className="h-4 w-4" />{job.salary}</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{job.posted}</span>
          </div>
          <div className="mt-4 flex gap-2">
            <Badge variant="secondary" className="bg-primary-foreground/15 text-primary-foreground border-primary-foreground/20">{job.type}</Badge>
            <Badge variant="secondary" className="bg-primary-foreground/15 text-primary-foreground border-primary-foreground/20">{job.level}</Badge>
          </div>
        </div>
      </div>

      <div className="container max-w-3xl px-4 py-8">
        <p className="mb-8 text-muted-foreground leading-relaxed">{job.description}</p>

        <Accordion type="multiple" defaultValue={["requirements"]} className="space-y-2">
          <AccordionItem value="requirements" className="rounded-lg border bg-card px-4">
            <AccordionTrigger className="font-display font-semibold">
              <span className="flex items-center gap-2"><GraduationCap className="h-4 w-4 text-primary" /> Requirements</span>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2 pb-2">
                {job.requirements.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {r}
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="responsibilities" className="rounded-lg border bg-card px-4">
            <AccordionTrigger className="font-display font-semibold">
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Responsibilities</span>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2 pb-2">
                {job.responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" /> {r}
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="benefits" className="rounded-lg border bg-card px-4">
            <AccordionTrigger className="font-display font-semibold">
              <span className="flex items-center gap-2">🎁 Benefits</span>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2 pb-2">
                {job.benefits.map((b, i) => (
                  <li key={i} className="text-sm text-muted-foreground">• {b}</li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="mt-8 flex gap-3">
          <Link to="/applicant">
            <Button size="lg" className="gap-2 font-semibold">Apply for this Position</Button>
          </Link>
          <Link to="/jobs">
            <Button size="lg" variant="outline">View Other Jobs</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
