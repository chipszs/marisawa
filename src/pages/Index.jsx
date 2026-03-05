import { Link } from "react-router-dom";
import { ArrowRight, Search, FileText, Heart, Shield, TrendingUp, Users, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockJobs, departments } from "@/data/mockJobs";
import { Badge } from "@/components/ui/badge";

const stats = [
  { label: "Open Positions", value: "12" },
  { label: "Departments Hiring", value: "10" },
  { label: "Locations", value: "3" },
  { label: "Avg. Screening Time", value: "<2 min" },
];

const testimonials = [
  {
    name: "Maria Santos",
    role: "Production Supervisor",
    department: "Manufacturing",
    years: "5 years at Mariwasa",
    quote: "I started as a machine operator and worked my way up. The company truly invests in your growth — I've attended multiple training programs and leadership seminars.",
  },
  {
    name: "Carlos Reyes",
    role: "IT Systems Analyst",
    department: "Information Technology",
    years: "3 years at Mariwasa",
    quote: "What I love most is how we're modernizing a traditional industry. I get to solve real problems every day, and leadership is always open to new ideas.",
  },
  {
    name: "Angela Cruz",
    role: "Marketing Coordinator",
    department: "Sales & Marketing",
    years: "4 years at Mariwasa",
    quote: "The camaraderie here is unmatched. We feel like family. Plus, the benefits — HMO, rice subsidy, and performance bonuses — really take care of us.",
  },
];

const whyApply = [
  {
    icon: Heart,
    title: "Employee Well-Being",
    desc: "Comprehensive HMO, rice subsidy, meal allowance, and annual health screenings for you and your dependents.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    desc: "Clear promotion paths, skills training programs, and cross-department mobility to help you advance.",
  },
  {
    icon: Shield,
    title: "Job Stability",
    desc: "Over 50 years in the industry. Mariwasa is a trusted name in Philippine ceramics with a strong future.",
  },
  {
    icon: Users,
    title: "Inclusive Culture",
    desc: "A diverse, family-oriented workplace where every team member's voice matters, from the factory floor to the boardroom.",
  },
];

const Index = () => {
  const featuredJobs = mockJobs.slice(0, 4);

  return (
    <div className="min-h-screen">
      <section className="hero-gradient px-4 py-20 text-primary-foreground md:py-28">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center animate-fade-up">
            <Badge variant="secondary" className="mb-4 bg-primary-foreground/15 text-primary-foreground border-primary-foreground/20">
              AI-Powered Recruitment
            </Badge>
            <h1 className="mb-4 font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Your Career at Mariwasa Starts Here
            </h1>
            <p className="mb-8 text-lg opacity-90 md:text-xl">
              Experience a smarter hiring process. Our AI screens, analyzes, and matches your profile to the best opportunities across all departments.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/jobs">
                <Button size="lg" variant="secondary" className="gap-2 font-semibold">
                  <Search className="h-4 w-4" /> Browse Jobs
                </Button>
              </Link>
              <Link to="/applicant">
                <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
                  <FileText className="h-4 w-4" /> Apply Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="-mt-8 px-4">
        <div className="container">
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card rounded-xl p-5 text-center shadow-lg">
                <div className="font-display text-2xl font-bold text-primary">{stat.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-2 font-display text-3xl font-bold">Why Should You Apply?</h2>
            <p className="text-muted-foreground">More than a job — a place where you belong and grow</p>
          </div>
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {whyApply.map((item) => (
              <div key={item.title} className="flex gap-4 rounded-xl border bg-card p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent">
                  <item.icon className="h-5 w-5 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="mb-1 font-display font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/50 px-4 py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-2 font-display text-3xl font-bold">Real Stories</h2>
            <p className="text-muted-foreground">Hear from employees who built their careers at Mariwasa</p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-xl border bg-card p-6">
                <Quote className="mb-3 h-6 w-6 text-primary/30" />
                <p className="mb-4 text-sm italic text-muted-foreground leading-relaxed">"{t.quote}"</p>
                <div className="border-t pt-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-display text-xs font-bold text-primary-foreground">
                      {t.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role} · {t.years}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="container">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="mb-1 font-display text-3xl font-bold">Featured Openings</h2>
              <p className="text-muted-foreground">Latest opportunities across departments</p>
            </div>
            <Link to="/jobs" className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline md:flex">
              View all jobs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {featuredJobs.map((job) => (
              <Link
                key={job.id}
                to={`/jobs/${job.id}`}
                className="group rounded-xl border bg-card p-5 transition-shadow hover:shadow-md"
              >
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-semibold group-hover:text-primary transition-colors">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">{job.department}</p>
                  </div>
                  <Badge variant="outline" className="shrink-0 text-xs">{job.type}</Badge>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span>📍 {job.location}</span>
                  <span>💰 {job.salary}</span>
                  <span>🕐 {job.posted}</span>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/jobs" className="mt-6 flex items-center justify-center gap-1 text-sm font-medium text-primary hover:underline md:hidden">
            View all jobs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="bg-muted/50 px-4 py-20">
        <div className="container">
          <div className="mb-8 text-center">
            <h2 className="mb-2 font-display text-3xl font-bold">Departments</h2>
            <p className="text-muted-foreground">We hire across all areas of our organization</p>
          </div>
          <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2">
            {departments.map((d) => (
              <Badge key={d} variant="secondary" className="px-4 py-2 text-sm">{d}</Badge>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t bg-card px-4 py-8">
        <div className="container text-center">
          <p className="font-display text-sm font-semibold">MARIWASA SIAM CERAMICS INC.</p>
          <p className="mt-1 text-xs text-muted-foreground">AI-Based Application Screening, Analysis & Job Matching System</p>
          <p className="mt-3 text-xs text-muted-foreground">© 2026 Mariwasa Recruitment Portal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
