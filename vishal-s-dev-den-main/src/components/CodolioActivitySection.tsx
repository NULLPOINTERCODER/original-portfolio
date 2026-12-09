import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Flame, Trophy, Star, Activity, ExternalLink, RefreshCw, Code2, Award } from "lucide-react";

interface HeatmapDay {
  date: string;
  count: number;
}

interface CodolioStats {
  maxStreak: number;
  currentStreak: number;
  totalActiveDays: number;
  totalSubmissions: number;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

const getIntensityClass = (count: number) => {
  if (count === 0) return "bg-white/[0.04] border border-white/[0.06]";
  if (count <= 2) return "bg-violet-500/30 border border-violet-500/20";
  if (count <= 5) return "bg-violet-500/55 border border-violet-500/30";
  if (count <= 8) return "bg-violet-400/80 border border-violet-400/40 shadow-[0_0_6px_rgba(139,92,246,0.4)]";
  return "bg-violet-400 border border-violet-300/50 shadow-[0_0_10px_rgba(139,92,246,0.6)]";
};

const generateMockHeatmapData = (): HeatmapDay[] => {
  const data: HeatmapDay[] = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const seed = (i * 37 + 13) % 100;
    let count = 0;
    if (seed > 48) count = (seed % 3) + 1;
    if (seed > 76) count = (seed % 5) + 3;
    if (seed > 93) count = (seed % 6) + 7;
    data.push({ date: date.toISOString().split("T")[0], count });
  }
  return data;
};

const parseCodolioPayload = (
  payload: any
): { heatmapData: HeatmapDay[]; stats: CodolioStats; leetCodeStats: any; codeChefStats: any } | null => {
  try {
    const platforms = payload?.data?.platformProfiles?.platformProfiles;
    if (!platforms || !Array.isArray(platforms)) {
      return null;
    }

    let leetCodeStats = null;
    let codeChefStats = null;
    let totalSubmissions = 0;
    let overallMaxStreak = 0;
    let overallCurrentStreak = 0;
    let overallTotalActiveDays = 0;

    const aggregatedCalendar: { [timestamp: string]: number } = {};

    platforms.forEach((p: any) => {
      if (p.platform === "leetcode") {
        leetCodeStats = {
          rating: p.userStats?.currentRating || p.userStats?.maxRating || 0,
          highestRating: p.userStats?.maxRating || 0,
          totalQuestions: p.totalQuestionStats?.totalQuestionCounts || 0,
        };
      } else if (p.platform === "codechef") {
        codeChefStats = {
          rating: p.userStats?.currentRating || 0,
          highestRating: p.userStats?.maxRating || 0,
          stars: p.userStats?.stars ? `${p.userStats.stars}` : "1",
          totalQuestions: p.totalQuestionStats?.totalQuestionCounts || 0,
        };
      }

      totalSubmissions += p.totalQuestionStats?.totalQuestionCounts || 0;

      const maxStreak = p.dailyActivityStatsResponse?.maxStreak;
      if (maxStreak && maxStreak > overallMaxStreak) overallMaxStreak = maxStreak;

      const currentStreak = p.dailyActivityStatsResponse?.currentStreak;
      if (currentStreak && currentStreak > overallCurrentStreak) overallCurrentStreak = currentStreak;

      const totalActiveDays = p.dailyActivityStatsResponse?.totalActiveDays;
      if (totalActiveDays && totalActiveDays > overallTotalActiveDays) overallTotalActiveDays = totalActiveDays;

      const cal = p.dailyActivityStatsResponse?.submissionCalendar;
      if (cal) {
        Object.entries(cal).forEach(([timestamp, count]) => {
          aggregatedCalendar[timestamp] = (aggregatedCalendar[timestamp] || 0) + (count as number);
        });
      }
    });

    const heatmapData: HeatmapDay[] = Object.entries(aggregatedCalendar).map(([timestamp, count]) => {
      const date = new Date(parseInt(timestamp) * 1000);
      return {
        date: date.toISOString().split("T")[0],
        count: count,
      };
    });

    heatmapData.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const activeDaysCount = overallTotalActiveDays || Object.keys(aggregatedCalendar).length;

    return {
      heatmapData,
      stats: {
        maxStreak: overallMaxStreak,
        currentStreak: overallCurrentStreak,
        totalActiveDays: activeDaysCount,
        totalSubmissions: totalSubmissions,
      },
      leetCodeStats,
      codeChefStats,
    };
  } catch {
    return null;
  }
};

const codingProfiles = [
  {
    platform: "LeetCode",
    metric: "620+",
    metricLabel: "Problems Solved",
    subMetric: "Rating: 1894",
    url: "https://leetcode.com/u/vishal_patel1/",
    handle: "@vishal_patel1",
    color: "text-amber-400",
    border: "border-amber-500/35",
    bg: "bg-amber-500/10",
    icon: Code2,
  },
  {
    platform: "CodeChef",
    metric: "1241",
    metricLabel: "1 Star Rating",
    subMetric: "Competitive Programming",
    url: "https://www.codechef.com/",
    handle: "CodeChef Profile",
    color: "text-orange-400",
    border: "border-orange-500/30",
    bg: "bg-orange-500/10",
    icon: Star,
  },
  {
    platform: "Smart Interviews",
    metric: "1646",
    metricLabel: "Platform Score",
    subMetric: "Silver to Diamond",
    url: "https://smartinterviews.in/",
    handle: "Smart Coder",
    color: "text-cyan-400",
    border: "border-cyan-500/30",
    bg: "bg-cyan-500/10",
    icon: Award,
  },
];

const CodolioActivitySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [heatmapData, setHeatmapData] = useState<HeatmapDay[]>([]);
  const [stats, setStats] = useState<CodolioStats>({
    maxStreak: 42,
    currentStreak: 5,
    totalActiveDays: 180,
    totalSubmissions: 650,
  });
  const [lcStats, setLcStats] = useState<any>(null);
  const [ccStats, setCcStats] = useState<any>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; date: string; count: number } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  const fetchCodolioData = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/codolio?t=${new Date().getTime()}`);
      const result = await response.json();

      if (result.success && result.payload) {
        const parsed = parseCodolioPayload(result.payload);
        if (parsed && parsed.heatmapData.length > 0) {
          const today = new Date();
          const dayMap = new Map(parsed.heatmapData.map((d) => [d.date, d.count]));
          const fullData: HeatmapDay[] = [];

          for (let i = 364; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split("T")[0];
            fullData.push({ date: dateStr, count: dayMap.get(dateStr) || 0 });
          }

          setHeatmapData(fullData);
          setStats(parsed.stats);
          setLcStats(parsed.leetCodeStats);
          setCcStats(parsed.codeChefStats);
          setIsLive(true);
          setIsLoading(false);
          return;
        }
      }
      throw new Error("Proxy returned no usable data");
    } catch {
      const mockData = generateMockHeatmapData();
      setHeatmapData(mockData);
      const activeDays = mockData.filter((d) => d.count > 0).length;
      setStats({
        maxStreak: 42,
        currentStreak: 5,
        totalActiveDays: activeDays,
        totalSubmissions: 620,
      });
      setIsLive(false);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCodolioData();
  }, []);

  const weeks: HeatmapDay[][] = [];
  const monthLabels: { month: string; weekIndex: number }[] = [];
  let currentMonth = -1;

  if (heatmapData.length > 0) {
    const firstDay = new Date(heatmapData[0].date).getDay();
    const padded: HeatmapDay[] = [];
    for (let i = 0; i < firstDay; i++) {
      padded.push({ date: "", count: -1 });
    }
    const allDays = [...padded, ...heatmapData];

    for (let i = 0; i < allDays.length; i += 7) {
      const week = allDays.slice(i, i + 7);
      weeks.push(week);

      const firstValid = week.find((d) => d.date !== "");
      if (firstValid) {
        const month = new Date(firstValid.date).getMonth();
        if (month !== currentMonth) {
          currentMonth = month;
          monthLabels.push({ month: MONTHS[month], weekIndex: weeks.length - 1 });
        }
      }
    }
  }

  const handleCellHover = (e: React.MouseEvent, day: HeatmapDay) => {
    if (day.count < 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      x: rect.left + rect.width / 2,
      y: rect.top - 8,
      date: day.date,
      count: day.count,
    });
  };

  const formatStars = (stars: string) => {
    if (!stars) return "1★";
    if (stars.includes("★") || stars.toLowerCase().includes("star")) return stars;
    return `${stars}★`;
  };

  const lcSolvedDisplay =
    lcStats?.totalQuestions && Number(lcStats.totalQuestions) >= 620
      ? `${lcStats.totalQuestions}+`
      : "620+";
  const lcRatingDisplay =
    lcStats?.rating && Number(lcStats.rating) >= 1894 ? lcStats.rating : "1894";
  const ccRatingDisplay =
    ccStats?.rating && Number(ccStats.rating) >= 1241
      ? `${ccStats.rating} (${formatStars(ccStats.stars)})`
      : "1241 (1★)";

  const statCards = [
    { label: "LeetCode Solved", value: lcSolvedDisplay, icon: Code2, color: "text-green-400", bg: "bg-green-400/10" },
    { label: "LeetCode Rating", value: lcRatingDisplay, icon: Trophy, color: "text-yellow-400", bg: "bg-yellow-400/10" },
    { label: "CodeChef", value: ccRatingDisplay, icon: Star, color: "text-amber-500", bg: "bg-amber-500/10" },
    { label: "Smart Interviews", value: "1646", icon: Award, color: "text-cyan-400", bg: "bg-cyan-400/10" },
    { label: "Total Submissions", value: Math.max(stats.totalSubmissions, 620), icon: Activity, color: "text-blue-400", bg: "bg-blue-400/10" },
    { label: "Max Streak", value: `${stats.maxStreak}`, icon: Flame, color: "text-orange-400", bg: "bg-orange-400/10" },
  ];

  return (
    <section id="code-activity" className="py-20 relative" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block mb-4"
          >
            <Activity size={48} className="text-primary mx-auto" />
          </motion.div>
          <h2 className="section-title text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
            Coding Profiles & Activity
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
            I actively practice Data Structures and Algorithms to improve my logical thinking,
            coding efficiency, and problem-solving abilities. I have solved{" "}
            <span className="text-primary font-semibold">620+ problems on LeetCode</span>, covering
            arrays, strings, linked lists, trees, graphs, recursion, dynamic programming, and other
            fundamental programming concepts.
          </p>
        </motion.div>

        {/* Coding Platform Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {codingProfiles.map((profile, i) => (
            <motion.a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`glass-card p-6 border ${profile.border} flex items-center justify-between gap-4 hover:shadow-[0_12px_30px_rgba(139,92,246,0.16)] transition-all group`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${profile.bg} ${profile.color} flex items-center justify-center shrink-0`}>
                  <profile.icon size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-foreground">{profile.platform}</h3>
                    <ExternalLink size={13} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">{profile.handle}</p>
                  <p className="text-xs text-foreground/75 mt-1">{profile.subMetric}</p>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${profile.color}`}>{profile.metric}</div>
                <div className="text-[11px] text-muted-foreground">{profile.metricLabel}</div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5 mb-10">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="glass-card p-5 flex flex-col items-center justify-center text-center group hover:bg-white/5 transition-all border border-white/10 hover:border-primary/30"
            >
              <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <h4 className="text-xl md:text-2xl font-bold text-foreground mb-1">
                {isLoading ? (
                  <div className="w-12 h-7 rounded bg-white/10 animate-pulse" />
                ) : (
                  stat.value
                )}
              </h4>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Heatmap */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-purple-500 to-indigo-500 rounded-3xl blur opacity-15 group-hover:opacity-25 transition duration-1000" />

          <div className="relative glass-card rounded-3xl p-6 md:p-8 bg-card/60 backdrop-blur-xl border border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className={`w-2.5 h-2.5 rounded-full ${isLive ? "bg-green-400" : "bg-primary"}`} />
                  {isLive && <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-green-400 animate-ping opacity-75" />}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Activity Heatmap</h3>
                  <p className="text-xs text-muted-foreground">
                    Synced with{" "}
                    <a
                      href="https://codolio.com/profile/V_Patel"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      Codolio
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={fetchCodolioData}
                  disabled={isLoading}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-foreground hover:bg-white/10 transition-colors disabled:opacity-50"
                  title="Live Sync"
                >
                  <RefreshCw size={12} className={isLoading ? "animate-spin" : ""} />
                  <span>Sync</span>
                </button>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span>Less</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-sm bg-white/[0.04] border border-white/[0.06]" />
                    <div className="w-3 h-3 rounded-sm bg-violet-500/30 border border-violet-500/20" />
                    <div className="w-3 h-3 rounded-sm bg-violet-500/55 border border-violet-500/30" />
                    <div className="w-3 h-3 rounded-sm bg-violet-400/80 border border-violet-400/40" />
                    <div className="w-3 h-3 rounded-sm bg-violet-400 border border-violet-300/50 shadow-[0_0_6px_rgba(139,92,246,0.4)]" />
                  </div>
                  <span>More</span>
                </div>
              </div>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center py-16">
                <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
              </div>
            ) : (
              <div className="overflow-x-auto custom-scrollbar pb-2">
                <div className="inline-block min-w-max">
                  <div className="flex ml-8 mb-1.5">
                    {monthLabels.map((label, idx) => {
                      const prevWeekIdx = idx > 0 ? monthLabels[idx - 1].weekIndex : 0;
                      const gap = idx === 0 ? label.weekIndex : label.weekIndex - prevWeekIdx;
                      return (
                        <div
                          key={`${label.month}-${idx}`}
                          className="text-[10px] text-muted-foreground/70"
                          style={{ width: `${gap * 14}px` }}
                        >
                          {label.month}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex gap-0">
                    <div className="flex flex-col gap-[2px] pr-1.5 pt-0">
                      {DAY_LABELS.map((label, i) => (
                        <div key={i} className="h-[11px] flex items-center">
                          <span className="text-[9px] text-muted-foreground/60 w-6 text-right">{label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-[2px]">
                      {weeks.map((week, colIndex) => (
                        <div key={colIndex} className="flex flex-col gap-[2px]">
                          {week.map((day, rowIndex) => (
                            <div
                              key={`${colIndex}-${rowIndex}`}
                              className={`w-[11px] h-[11px] rounded-[2px] transition-all duration-150 ${
                                day.count < 0
                                  ? "bg-transparent"
                                  : `${getIntensityClass(day.count)} hover:scale-[1.6] hover:z-20 cursor-pointer`
                              }`}
                              onMouseEnter={(e) => day.count >= 0 && handleCellHover(e, day)}
                              onMouseLeave={() => setTooltip(null)}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {tooltip && (
        <div
          className="fixed z-[100] pointer-events-none px-3 py-2 rounded-lg bg-gray-900/95 backdrop-blur border border-white/10 shadow-xl text-xs"
          style={{
            left: tooltip.x,
            top: tooltip.y,
            transform: "translate(-50%, -100%)",
          }}
        >
          <div className="font-semibold text-foreground">
            {tooltip.count} submission{tooltip.count !== 1 ? "s" : ""}
          </div>
          <div className="text-muted-foreground">
            {new Date(tooltip.date).toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </div>
        </div>
      )}
    </section>
  );
};

export default CodolioActivitySection;
