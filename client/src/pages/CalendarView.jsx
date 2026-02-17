import { useState, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import useIssueStore from '../stores/issueStore';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarView() {
    const { states } = useOutletContext();
    const { issues } = useIssueStore();
    const [current, setCurrent] = useState(new Date());

    const year = current.getFullYear();
    const month = current.getMonth();

    const calendarDays = useMemo(() => {
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const days = [];

        for (let i = 0; i < firstDay; i++) days.push(null);
        for (let d = 1; d <= daysInMonth; d++) days.push(d);
        return days;
    }, [year, month]);

    const issuesByDate = useMemo(() => {
        const map = {};
        issues.forEach((issue) => {
            if (issue.dueDate) {
                const d = new Date(issue.dueDate);
                const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
                if (!map[key]) map[key] = [];
                map[key].push(issue);
            }
        });
        return map;
    }, [issues]);

    const today = new Date();
    const isToday = (d) =>
        d === today.getDate() && month === today.getMonth() && year === today.getFullYear();

    const getStateColor = (issue) => {
        const stateId = issue.stateId?._id || issue.stateId;
        const state = states.find((s) => s._id === stateId);
        return state?.color || '#6b7280';
    };

    return (
        <div className="p-4 md:p-6">
            {/* Month nav */}
            <div className="flex items-center justify-between mb-4">
                <button
                    onClick={() => setCurrent(new Date(year, month - 1, 1))}
                    className="p-2 rounded-lg hover:bg-surface-100 text-surface-500"
                >
                    <ChevronLeft size={20} />
                </button>
                <h2 className="text-lg font-bold text-surface-900">
                    {current.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </h2>
                <button
                    onClick={() => setCurrent(new Date(year, month + 1, 1))}
                    className="p-2 rounded-lg hover:bg-surface-100 text-surface-500"
                >
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 gap-px mb-1">
                {DAYS.map((d) => (
                    <div key={d} className="text-center text-xs font-semibold text-surface-400 py-2">{d}</div>
                ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-px bg-surface-200 rounded-xl overflow-hidden">
                {calendarDays.map((day, i) => {
                    const key = day ? `${year}-${month}-${day}` : null;
                    const dayIssues = key ? issuesByDate[key] || [] : [];

                    return (
                        <div
                            key={i}
                            className={`min-h-[80px] md:min-h-[100px] bg-white p-1.5 ${!day ? 'bg-surface-50' : ''}`}
                        >
                            {day && (
                                <>
                                    <span
                                        className={`inline-flex items-center justify-center w-7 h-7 text-xs font-medium rounded-full ${isToday(day)
                                                ? 'bg-primary-600 text-white'
                                                : 'text-surface-600'
                                            }`}
                                    >
                                        {day}
                                    </span>
                                    <div className="space-y-0.5 mt-0.5">
                                        {dayIssues.slice(0, 3).map((issue) => (
                                            <div
                                                key={issue._id}
                                                className="text-xs px-1.5 py-0.5 rounded truncate font-medium"
                                                style={{
                                                    backgroundColor: getStateColor(issue) + '20',
                                                    color: getStateColor(issue),
                                                }}
                                            >
                                                {issue.title}
                                            </div>
                                        ))}
                                        {dayIssues.length > 3 && (
                                            <div className="text-xs text-surface-400 pl-1">+{dayIssues.length - 3} more</div>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
