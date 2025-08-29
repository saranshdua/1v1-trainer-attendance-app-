import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Calendar, Clock, User, Zap } from "lucide-react";

interface SessionCardProps {
  trainerName: string;
  sessionTitle: string;
  sessionTime: string;
  motivationalNote: string;
  meetLink: string;
  onJoinSession: () => void;
}

export function SessionCard({
  trainerName,
  sessionTitle,
  sessionTime,
  motivationalNote,
  meetLink,
  onJoinSession,
}: SessionCardProps) {
  const handleJoinSession = () => {
    // Log attendance
    onJoinSession();
    
    // Redirect to Google Meet
    window.open(meetLink, '_blank');
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg">
      <CardHeader className="text-center pb-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <User className="w-5 h-5 text-primary" />
          <span className="text-muted-foreground">{trainerName}</span>
        </div>
        <h1 className="text-primary mb-3">{sessionTitle}</h1>
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{sessionTime}</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="text-center">
        <div className="mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-primary" />
            <span className="text-primary">Motivation</span>
          </div>
          <p className="text-muted-foreground italic">"{motivationalNote}"</p>
        </div>
        
        <Button 
          onClick={handleJoinSession}
          size="lg"
          className="w-full py-6 text-lg"
        >
          Join Session
        </Button>
        
        <p className="text-xs text-muted-foreground mt-3">
          Clicking "Join Session" will log your attendance and open Google Meet
        </p>
      </CardContent>
    </Card>
  );
}