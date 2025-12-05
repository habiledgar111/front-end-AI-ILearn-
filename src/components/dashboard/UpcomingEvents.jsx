const events = [
  { id: 1, date: "29", month: "Sept", title: "Practical theory", type: "Assignments", color: "text-coral" },
  { id: 2, date: "29", month: "Sept", title: "Practical theory 1", type: "Test", color: "text-primary" },
  { id: 3, date: "29", month: "Sept", title: "Practical theory 2", type: "Lessons", color: "text-mint" },
  { id: 4, date: "29", month: "Sept", title: "Practical theory 3", type: "Assignments", color: "text-peach" },
];

export default function UpcomingEvents() {
  return (
    <div className="bg-card rounded-2xl p-5 border border-border">
      <h3 className="font-semibold mb-4">Upcoming</h3>
      
      <div className="space-y-4">
        {events.map((event) => (
          <div key={event.id} className="flex items-start gap-3">
            <div className="text-center bg-secondary rounded-lg px-2 py-1 min-w-[40px]">
              <p className="text-sm font-semibold">{event.date}</p>
              <p className="text-xs text-muted-foreground">{event.month}</p>
            </div>
            <div>
              <p className="text-sm font-medium">{event.title}</p>
              <p className={`text-xs ${event.color}`}>• {event.type}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
