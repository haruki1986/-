import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Plus, Users, LockKeyhole, Trash2 } from 'lucide-react';
import { Reservation } from '../types';

interface SidebarProps {
  selectedDate: Date | null;
  reservations: Reservation[];
  onAddReservation: (name: string) => void;
  onDeleteReservation: (id: string) => void;
}

// Deterministic color generation based on string (shared logic)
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

const Sidebar: React.FC<SidebarProps> = ({
  selectedDate,
  reservations,
  onAddReservation,
  onDeleteReservation,
}) => {
  const [committeeName, setCommitteeName] = useState('');
  const hasReservation = reservations.length > 0;

  if (!selectedDate) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 bg-white rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <CalendarIcon size={32} className="text-slate-300" />
        </div>
        <p className="text-sm font-medium">日付を選択して予約を管理</p>
      </div>
    );
  }

  const formattedDate = new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  }).format(selectedDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!committeeName.trim() || hasReservation) return;
    onAddReservation(committeeName);
    setCommitteeName('');
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <CalendarIcon size={20} className="text-indigo-600" />
          {formattedDate}
        </h3>
        <p className="text-xs text-slate-500 mt-1 pl-7">
          {hasReservation ? '予約済み' : '予約可能'}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {!hasReservation ? (
          <div className="text-center py-8 text-slate-400 border-2 border-dashed border-slate-100 rounded-xl">
            <p className="text-sm">予約はまだありません</p>
          </div>
        ) : (
          <div className="space-y-3">
            {reservations.map((res) => {
              const color = getCommitteeColor(res.committeeName);
              return (
                <div
                  key={res.id}
                  className={`p-4 rounded-xl border transition-all duration-200 shadow-sm ${color.bg} ${color.border}`}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="mt-1 w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                      <Users size={16} className={color.text} />
                    </div>
                    <div>
                      <h4 className={`font-bold ${color.text} text-lg`}>{res.committeeName}</h4>
                      <p className={`text-xs ${color.text} opacity-80 mt-0.5 flex items-center gap-1 font-medium`}>
                        <Clock size={10} /> 予約済み
                      </p>
                    </div>
                  </div>
                  
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onDeleteReservation(res.id);
                    }}
                    className="w-full py-2 bg-white/70 hover:bg-white text-slate-600 hover:text-red-600 text-sm font-medium rounded-lg transition-colors border border-transparent hover:border-red-200 flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Trash2 size={16} />
                    この予約を削除
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="p-6 border-t border-slate-100 bg-white">
        {hasReservation ? (
          <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
             <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-2 text-slate-500">
               <LockKeyhole size={20} />
             </div>
             <p className="text-xs text-slate-500 font-medium">
               この日は既に予約が入っています。<br/>
               新たな予約を入れるには、現在の予約を削除してください。
             </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <label htmlFor="committee" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              新規予約
            </label>
            <div className="flex gap-2">
              <input
                id="committee"
                type="text"
                value={committeeName}
                onChange={(e) => setCommitteeName(e.target.value)}
                placeholder="委員会名を入力"
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                autoFocus
              />
              <button
                type="submit"
                disabled={!committeeName.trim()}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 rounded-xl flex items-center justify-center transition-colors shadow-lg shadow-indigo-200"
              >
                <Plus size={20} />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Sidebar;