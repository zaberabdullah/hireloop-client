"use client";

import { useSession } from "@/lib/auth-client";
import React from "react";
import { Persons, Circle, Briefcase, UserCheck, File, ThunderboltFill,  } from "@gravity-ui/icons";
import { DashboardStats } from "@/components/dashboard/DashboardStats";


const RecruiterDashboardHomePage = () => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <div>Loading...</div>;
  }

  const recruiterStats = [
    { title: "Total Job Posts", count: 48, icon: <File size={20} /> },
    { title: "Total Applicants", count: 1284, icon: <Persons size={20} /> },
    { title: "Active Jobs", count: 18, icon: <ThunderboltFill size={20} /> },
    { title: "Jobs Closed", count: 32, icon: <Circle size={20} /> },
  ];

  const user = session?.user;

  return (
    <div>
      <h2 className="text-2xl pt-5">Welcome back, {user?.name}!</h2>
      <DashboardStats statsData={recruiterStats} />
    </div>
  );    
};

export default RecruiterDashboardHomePage;
