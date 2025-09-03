"use client";

import { useEffect, useState } from "react";
import { fetchEmails, processEmails } from "../lib/api";
import EmailCard from "../components/EmailCard";

interface Email {
  subject: string;
  espType: string;
  receivingChain: string[];
}

export default function Page() {
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadEmails() {
    const data = await fetchEmails();
    setEmails(data);
  }

  async function handleProcess() {
    setLoading(true);
    await processEmails();
    await loadEmails();
    setLoading(false);
  }

  useEffect(() => {
    loadEmails();
  }, []);

  return (
        <main className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-extrabold text-gray-800 flex items-center gap-2">
            Email Analyzer
          </h1>
          <button
            onClick={handleProcess}
            disabled={loading}
            className="px-5 py-2.5 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition disabled:opacity-60"
          >
            {loading ? "Processing..." : "Fetch Emails"}
          </button>
        </div>

        {/* Emails */}
        <div className="space-y-4">
          {emails.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-2xl shadow">
              <p className="text-gray-500 text-lg">📭 No emails processed yet.</p>
            </div>
          ) : (
            emails.map((email, i) => (
              <EmailCard
                key={i}
                subject={email.subject}
                espType={email.espType}
                receivingChain={email.receivingChain}
              />
            ))
          )}
        </div>
      </div>
    </main>
  );
}

