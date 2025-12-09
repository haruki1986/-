import React, { useState, useEffect } from 'react';
import Calendar from './components/Calendar';
import Sidebar from './components/Sidebar';
import { Reservation } from './types';
import { CalendarCheck } from 'lucide-react';

const App: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  
  // Initialize with some dummy data if empty, or load from localStorage in a real app
  const [reservations, setReservations] = useState<Reservation[]>(() => {
    try {
      const saved = localStorage.getItem('reservations');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to parse reservations', e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('reservations', JSON.stringify(reservations));
  }, [reservations]);

  const formatDateKey = (d: Date) => {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    // If clicked date is in another month, switch to that month
    if (date.getMonth() !== currentDate.getMonth()) {
      setCurrentDate(new Date(date.getFullYear(), date.getMonth(), 1));
    }
  };

  const handleAddReservation = (name: string) => {
    if (!selectedDate) return;

    // Use crypto.randomUUID if available, otherwise fallback to Date+Random
    const id = typeof crypto !== 'undefined' && crypto.randomUUID 
      ? crypto.randomUUID() 
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    const newReservation: Reservation = {
      id,
      date: formatDateKey(selectedDate),
      committeeName: name,
      createdAt: Date.now(),
    };

    setReservations((prev) => [...prev, newReservation]);
  };

  const handleDeleteReservation = (id: string) => {
    if (window.confirm('この予約を削除しますか？')) {
      setReservations((prev) => prev.filter((r) => r.id !== id));
    }
  };

  // Filter reservations for the selected date
  const selectedDateReservations = selectedDate
    ? reservations.filter((r) => r.date === formatDateKey(selectedDate))
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-200">
              <CalendarCheck className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              事務局予約システム
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Calendar Section (Left/Top) */}
          <div className="flex-1 lg:flex-[2]">
            <Calendar
              currentDate={currentDate}
              selectedDate={selectedDate}
              reservations={reservations}
              onDateClick={handleDateClick}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
            />
          </div>

          {/* Sidebar Section (Right/Bottom) */}
          <div className="flex-1 lg:flex-[1] min-w-[320px]">
            <Sidebar
              selectedDate={selectedDate}
              reservations={selectedDateReservations}
              onAddReservation={handleAddReservation}
              onDeleteReservation={handleDeleteReservation}
            />
          </div>

        </div>
      </main>
      
      <footer className="py-6 text-center text-slate-400 text-sm">
        &copy; {new Date().getFullYear()} 事務局予約システム
      </footer>
    </div>
  );
};

export default App;