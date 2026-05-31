import React from "react";
import StatusForm from "./_components/StatusForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Check Status | RPRDAC",
};

export default function CheckStatusPage() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 md:p-8">
        <h1 className="text-2xl font-bold text-center mb-6">স্ট্যাটাস চেক</h1>
        <StatusForm />
      </div>
    </main>
  );
}
