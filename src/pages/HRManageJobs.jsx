import { useState } from "react";
import { Plus, Pencil, Trash2, BriefcaseBusiness } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { mockJobs, departments } from "@/data/mockJobs";

const HRManageJobs = () => {
  return (
    <div className="min-h-screen">
      <div className="hero-gradient px-4 py-10 text-primary-foreground">
        <div className="container">
          <h1 className="mb-2 font-display text-3xl font-bold">Manage Job Openings</h1>
          <p className="opacity-90">Create, edit, and close job positions</p>
        </div>
      </div>

      <div className="container px-4 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{mockJobs.length} active openings</p>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1"><Plus className="h-4 w-4" /> Add Job</Button>
            </DialogTrigger>
            <DialogContent className="bg-card max-w-lg">
              <DialogHeader>
                <DialogTitle className="font-display">Create New Job Opening</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Job Title</Label>
                  <Input placeholder="e.g. Quality Control Inspector" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label>Department</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent className="bg-card">
                        {departments.map((d) => (
                          <SelectItem key={d} value={d}>{d}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Job Type</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent className="bg-card">
                        <SelectItem value="Full-time">Full-time</SelectItem>
                        <SelectItem value="Part-time">Part-time</SelectItem>
                        <SelectItem value="Contract">Contract</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label>Location</Label>
                    <Input placeholder="e.g. Sto. Tomas, Batangas" />
                  </div>
                  <div className="space-y-2">
                    <Label>Salary Range</Label>
                    <Input placeholder="e.g. ₱25,000 – ₱35,000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea placeholder="Job description..." rows={3} />
                </div>
                <div className="space-y-2">
                  <Label>Requirements (comma-separated)</Label>
                  <Textarea placeholder="e.g. Bachelor's degree, 2+ years experience..." rows={2} />
                </div>
                <Button className="w-full">Publish Job Opening</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-3">
          {mockJobs.map((job) => (
            <div key={job.id} className="flex items-center justify-between rounded-xl border bg-card p-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <BriefcaseBusiness className="h-4 w-4 text-primary shrink-0" />
                  <h3 className="font-semibold truncate">{job.title}</h3>
                  <Badge variant="outline" className="shrink-0 text-xs">{job.type}</Badge>
                  <Badge variant="success" className="shrink-0 text-xs">Active</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{job.department} · {job.location} · {job.salary}</p>
              </div>
              <div className="flex shrink-0 gap-2 ml-4">
                <Button size="sm" variant="outline" className="gap-1"><Pencil className="h-3 w-3" /> Edit</Button>
                <Button size="sm" variant="ghost" className="gap-1 text-destructive"><Trash2 className="h-3 w-3" /> Close</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HRManageJobs;
