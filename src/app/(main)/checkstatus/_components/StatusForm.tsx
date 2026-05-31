"use client";

import React, { useState } from "react";
import { UserStatusData } from "../_types/status";
import StatusResult from "./StatusResult";

export default function StatusForm() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchResult, setSearchResult] = useState<UserStatusData | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // 🔗 সরাসরি এই ফোল্ডারের ভেতরের এপিআই-কে কল করুন!
    try {
      const res = await fetch(`/check-status/api?phone=${phone}`);
      const data = await res.json();
      setSearchResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSearch} className="space-y-4">
        <input
          type="tel"
          placeholder="017XXXXXXXX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full px-4 py-3 bg-slate-50 border rounded-xl"
        />
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-xl"
        >
          {loading ? "খোঁজা হচ্ছে..." : "স্ট্যাটাস দেখুন"}
        </button>
      </form>

      {searchResult && <StatusResult result={searchResult} />}
    </>
  );
}
