import { Clock, Flame, Target } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: number | string;
    unit?: string;
    icon: typeof Clock;
    color: string;
    bgColor: string;
}

export const StatsCard = ({ title, value, unit, icon: Icon, color, bgColor }: StatsCardProps) => {
    return (
        <div className={`card ${bgColor} border-0`}>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-gray-400 mb-1">{title}</p>
                    <div className="flex items-baseline gap-1">
                        <span className={`text-2xl font-bold ${color}`}>{value}</span>
                        {unit && <span className="text-sm text-gray-400">{unit}</span>}
                    </div>
                </div>
                <div className={`w-12 h-12 rounded-xl ${bgColor.replace('/20', '/30')} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                </div>
            </div>
        </div>
    );
};

export const WeeklyHoursCard = ({ hours }: { hours: number }) => (
    <StatsCard
        title="本周学习"
        value={hours.toFixed(1)}
        unit="小时"
        icon={Clock}
        color="text-accent"
        bgColor="bg-accent/20"
    />
);

export const StudyDaysCard = ({ days }: { days: number }) => (
    <StatsCard
        title="累计学习"
        value={days}
        unit="天"
        icon={Target}
        color="text-green-400"
        bgColor="bg-green-400/20"
    />
);

export const StreakCard = ({ streak }: { streak: number }) => (
    <StatsCard
        title="连续打卡"
        value={streak}
        unit="天"
        icon={Flame}
        color="text-warning"
        bgColor="bg-warning/20"
    />
);
