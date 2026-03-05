import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, MapPin, Clock, Banknote } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockJobs, departments } from "@/data/mockJobs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

const Jobs = () => {
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState("all");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = mockJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.department.toLowerCase().includes(search.toLowerCase());
    const matchesDept = deptFilter === "all" || job.department === deptFilter;
    const matchesLevel = levelFilter === "all" || job.level === levelFilter;
    return matchesSearch && matchesDept && matchesLevel;
  });

  return (
    <div className="min-h-screen">
      <div className="hero-gradient px-4 py-12 text-primary-foreground">
        <div className="container">
          <h1 className="mb-2 font-display text-3xl font-bold">Browse Jobs</h1>
          <p className="opacity-90">Find your perfect role at Mariwasa Siam Ceramics</p>
          <div className="mt-6 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by title or department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-card text-foreground"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4 py-8">
        <Collapsible open={filtersOpen} onOpenChange={setFiltersOpen} className="mb-6">
          <CollapsibleTrigger asChild>
            <Button variant="outline" size="sm" className="mb-3 gap-2">
              <Filter className="h-4 w-4" /> Filters
              <ChevronDown className={`h-4 w-4 transition-transform ${filtersOpen ? "rotate-180" : ""}`} />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="flex flex-wrap gap-3 rounded-lg border bg-card p-4">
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
              <Select value={levelFilter} onValueChange={setLevelFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent className="bg-card">
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="Entry Level">Entry Level</SelectItem>
                  <SelectItem value="Mid Level">Mid Level</SelectItem>
                </SelectContent>
              </Select>
              {(deptFilter !== "all" || levelFilter !== "all") && (
                <Button variant="ghost" size="sm" onClick={() => { setDeptFilter("all"); setLevelFilter("all"); }}>
                  Clear
                </Button>
              )}
            </div>
          </CollapsibleContent>
        </Collapsible>

        <p className="mb-4 text-sm text-muted-foreground">{filtered.length} position{filtered.length !== 1 ? "s" : ""} found</p>

        <div className="grid gap-3">
          {filtered.map((job) => (
            <Link
              key={job.id}
              to={`/jobs/${job.id}`}
              className="group rounded-xl border bg-card p-5 transition-all hover:shadow-md hover:border-primary/30"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold group-hover:text-primary transition-colors">{job.title}</h3>
                  <p className="text-sm text-muted-foreground">{job.department}</p>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{job.location}</span>
                    <span className="flex items-center gap-1"><Banknote className="h-3 w-3" />{job.salary}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{job.posted}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant="outline">{job.type}</Badge>
                  <Badge variant="secondary">{job.level}</Badge>
                </div>
              </div>
            </Link>
          ))}
          {filtered.length === 0 && (
            <div className="py-16 text-center text-muted-foreground">
              <p className="text-lg">No positions match your search.</p>
              <p className="text-sm">Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
