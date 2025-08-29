import { AttendanceRecord, SessionData } from '../types/attendance';
import { toast } from 'sonner@2.0.3';

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  });
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
}

export function createAttendanceRecord(sessionData: SessionData): AttendanceRecord {
  const now = new Date();
  
  return {
    id: Date.now().toString(),
    date: formatDate(now),
    time: formatTime(now),
    sessionTitle: sessionData.sessionTitle,
    trainerName: sessionData.trainerName,
    status: 'attended'
  };
}

export function showAttendanceToast(): void {
  toast.success("Attendance logged successfully!", {
    description: "Joining session now..."
  });
}