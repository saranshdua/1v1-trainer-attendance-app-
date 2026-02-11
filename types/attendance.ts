export interface AttendanceRecord {
  id: string;
  date: string;
  time: string;
  sessionTitle: string;
  trainerName: string;
  status: 'attended';
}

export interface SessionData {
  trainerName: string;
  sessionTitle: string;
  sessionTime: string;
  motivationalNote: string;
  meetLink: string;
}
