import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import 'tailwindcss/tailwind.css';

interface CalendarProps {
  events: Array<{ title: string; date: string }>;
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ events, className }) => {
  return (
    <FullCalendar
      plugins={[dayGridPlugin]}
      initialView="dayGridMonth"
      events={events}
      className={className}
      aria-label="calendar"
    />
  );
};

export default Calendar;
