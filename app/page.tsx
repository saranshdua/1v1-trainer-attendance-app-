"use client";

import { useState } from "react";
import { SessionCard } from "@/components/SessionCard";
import { AttendanceHistory } from "@/components/AttendanceHistory";
import { MOCK_SESSION_DATA } from "@/lib/session";
import { createAttendanceRecord, showAttendanceToast } from "@/lib/attendance";

interface AttendanceRecord {
  id: string;
  date: string;
  time: string;
  sessionTitle: string;
  trainerName: string;
  status: "attended";
}

export default function Home() {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);

  const handleJoinSession = () => {
    const record = createAttendanceRecord(MOCK_SESSION_DATA);
    setRecords((prev) => [record, ...prev]);
    showAttendanceToast();
  };

  return (
    <main className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-md mx-auto space-y-6">
        <SessionCard
          trainerName={MOCK_SESSION_DATA.trainerName}
          sessionTitle={MOCK_SESSION_DATA.sessionTitle}
          sessionTime={MOCK_SESSION_DATA.sessionTime}
          motivationalNote={MOCK_SESSION_DATA.motivationalNote}
          meetLink={MOCK_SESSION_DATA.meetLink}
          onJoinSession={handleJoinSession}
        />
        <AttendanceHistory records={records} />
      </div>
    </main>
  );
}
