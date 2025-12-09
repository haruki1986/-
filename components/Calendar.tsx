import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CalendarDay, Reservation } from '../types';

interface CalendarProps {
  currentDate: Date;
  selectedDate: Date | null;
  reservations: Reservation[];
  onDateClick: (date: Date) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

// Deterministic color generation based on string
const COMMITTEE_COLORS = [
  { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200' },
  { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200' },
  { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-200' },
  { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200' },
  { bg: 'bg-lime-100', text: 'text-lime-800', border: 'border-lime-200' },
  { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' },
  { bg: 'bg-emerald-100', text: 'text-emerald-800', border: 'border-emerald-200' },
  { bg: 'bg-teal-100', text: 'text-teal-800', border: 'border-teal-200' },
  { bg: 'bg-cyan-100', text: 'text-cyan-800', border: 'border-cyan-200' },
  { bg: 'bg-sky-100', text: 'text-sky-800', border: 'border-sky-200' },
  { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200' },
  { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-200' },
  { bg: 'bg-violet-100', text: 'text-violet-800', border: 'border-violet-200' },
  { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-200' },
  { bg: 'bg-fuchsia-100', text: 'text-fuchsia-800', border: 'border-fuchsia-200' },
  { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-200' },
  { bg: 'bg-rose-100', text: 'text-rose-800', border: 'border-rose-200' },
];

const getCommitteeColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return COMMITTEE_COLORS[Math.abs(hash) % COMMITTEE_COLORS.length];
};

const Calendar: React.FC<CalendarProps> = ({
  currentDate,
  selectedDate,
  reservations,
  onDateClick,
  onPrevMonth,
  onNextMonth,
}) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Helper to format date key
  const formatDateKey = (d: Date) => {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  const getDaysArray = () => {
    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startingDayOfWeek = firstDayOfMonth.getDay(); // 0 = Sunday

    const days: CalendarDay[] = [];

    // Previous month padding
    for (let i = 0; i < startingDayOfWeek; i++) {
      const d = new Date(year, month, 1 - (startingDayOfWeek - i));
      days.push({
        date: d,
        isCurrentMonth: false,
        isToday: false,
        reservation: reservations.find(r => r.date === formatDateKey(d)),
      });
    }

    // Current month
    const today = new Date();
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(year, month, i);
      days.push({
        date: d,
        isCurrentMonth: true,
        isToday:
          d.getDate() === today.getDate() &&
          d.getMonth() === today.getMonth() &&
          d.getFullYear() === today.getFullYear(),
        reservation: reservations.find(r => r.date === formatDateKey(d)),
      });
    }

    // Next month padding to fill 6 rows (42 days)
    const remainingSlots = 42 - days.length;
    for (let i = 1; i <= remainingSlots; i++) {
      const d = new Date(year, month + 1, i);
      days.push({
        date: d,
        isCurrentMonth: false,
        isToday: false,
        reservation: reservations.find(r => r.date === formatDateKey(d)),
      });
    }

    return days;
  };

  const days = getDaysArray();
  const weekDays = ['日', '月', '火', '水', '木', '金', '土'];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">
          {year}年 {month + 1}月
        </h2>
        <div className="flex gap-2">
          <button
            onClick={onPrevMonth}
            className="p-2 hover:bg-white hover:shadow-sm rounded-full transition-all text-slate-600 border border-transparent hover:border-slate-200"
            aria-label="Previous month"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={onNextMonth}
            className="p-2 hover:bg-white hover:shadow-sm rounded-full transition-all text-slate-600 border border-transparent hover:border-slate-200"
            aria-label="Next month"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="p-4">
        <div className="grid grid-cols-7 mb-2">
          {weekDays.map((day, i) => (
            <div
              key={day}
              className={`text-center text-xs font-semibold py-2 ${
                i === 0 ? 'text-rose-500' : i === 6 ? 'text-blue-500' : 'text-slate-400'
              }`}
            >
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 lg:gap-2">
          {days.map((dayObj, index) => {
            const isSelected =
              selectedDate &&
              dayObj.date.getDate() === selectedDate.getDate() &&
              dayObj.date.getMonth() === selectedDate.getMonth() &&
              dayObj.date.getFullYear() === selectedDate.getFullYear();
            
            const colorStyle = dayObj.reservation 
              ? getCommitteeColor(dayObj.reservation.committeeName) 
              : null;

            return (
              <button
                key={index}
                onClick={() => onDateClick(dayObj.date)}
                className={`
                  relative h-16 lg:h-32 flex flex-col items-center justify-start pt-2 rounded-xl transition-all duration-200 overflow-hidden
                  ${!dayObj.isCurrentMonth ? 'text-slate-300 bg-slate-50/50' : 'text-slate-700 bg-white hover:bg-indigo-50/50 hover:border-indigo-100'}
                  ${isSelected ? '!bg-indigo-600 !text-white shadow-md ring-2 ring-indigo-200' : 'border border-transparent'}
                  ${dayObj.isToday && !isSelected ? 'font-bold text-indigo-600 bg-indigo-50' : ''}
                `}
              >
                <span className={`text-sm mb-1 ${dayObj.isToday && !isSelected ? 'underline decoration-indigo-300 underline-offset-2' : ''}`}>
                  {dayObj.date.getDate()}
                </span>
                
                {/* Committee Name Display */}
                {dayObj.reservation && colorStyle && (
                  <div className="w-full px-1 mt-auto pb-1 lg:pb-2">
                     <div className={`
                       text-[10px] lg:text-xs px-1.5 py-1 rounded-md truncate w-full text-center font-bold
                       ${colorStyle.bg} ${colorStyle.text} ${colorStyle.border} border shadow-sm
                     `}>
                       {dayObj.reservation.committeeName}
                     </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Calendar;