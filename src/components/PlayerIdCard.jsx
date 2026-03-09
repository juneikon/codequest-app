import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const rankColors = {
  "Academy Student": "from-sky-400 via-indigo-400 to-emerald-400",
  Genin: "from-emerald-400 via-lime-300 to-sky-400",
  Chunin: "from-cyan-400 via-sky-400 to-violet-500",
  "ANBU Black Ops": "from-violet-500 via-fuchsia-500 to-amber-400",
  Sannin: "from-amber-400 via-orange-500 to-rose-500",
  Elite: "from-rose-500 via-fuchsia-500 to-sky-400",
};

export function PlayerIdCard({ user }) {
  const gradient = rankColors[user.rank] || rankColors["Academy Student"];
  const joinDate = user.joinDate ? new Date(user.joinDate) : null;
  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 3)
        .toUpperCase()
    : "CQ";

  const badges = Array.isArray(user.badges) ? user.badges : [];

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-900/40 shadow-[0_0_35px_rgba(56,189,248,0.45)]">
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradient} opacity-40 mix-blend-screen`}
        />

        <CardContent className="relative flex flex-col md:flex-row items-stretch gap-6 p-6 md:p-7">
          <div className="flex items-center md:items-start gap-4 md:gap-5">
            <motion.div
              className="relative h-24 w-24 md:h-28 md:w-28 rounded-2xl overflow-hidden bg-slate-900/90 border border-cyan-300/50 shadow-[0_0_25px_rgba(34,211,238,0.7)]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {user.avatarUrl || user.profileImageUrl ? (
                <img
                  src={user.avatarUrl || user.profileImageUrl}
                  alt={user.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-sky-900 text-3xl font-bold text-sky-200">
                  {initials}
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-cyan-300/20" />
            </motion.div>

            <div className="space-y-1 md:space-y-1.5">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/70 px-3 py-1 border border-sky-400/50">
                <span className="text-xs uppercase tracking-[0.2em] text-sky-200">
                  PLAYER ID
                </span>
                <span className="text-[10px] text-slate-300/80">
                  #{user.id?.slice(0, 6) ?? "LOBBY"}
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-wide text-slate-50 drop-shadow-[0_0_12px_rgba(15,23,42,0.9)]">
                {user.name}
              </h2>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-200/80">
                <span className="px-2 py-1 rounded-full bg-slate-900/70 border border-emerald-300/60 text-emerald-200 font-semibold uppercase tracking-wide text-[10px]">
                  {user.rank}
                </span>
                {joinDate && (
                  <span className="px-2 py-1 rounded-full bg-slate-900/80 border border-slate-600/60 text-slate-200">
                    Joined{" "}
                    {joinDate.toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4 text-xs md:text-sm">
            <div className="rounded-xl bg-slate-950/50 border border-cyan-400/40 px-3 py-2.5 md:px-4 md:py-3 shadow-[0_0_20px_rgba(8,47,73,0.9)]">
              <div className="text-[10px] uppercase tracking-[0.22em] text-cyan-200/90 mb-1">
                Spirit Points
              </div>
              <div className="text-lg md:text-xl font-bold text-cyan-100 tabular-nums">
                {user.points?.toLocaleString() ?? "100,000"}
              </div>
              <div className="text-[10px] text-cyan-200/80 mt-1">
                Fuel for rank ascension
              </div>
            </div>

            <div className="rounded-xl bg-slate-950/40 border border-amber-400/50 px-3 py-2.5 md:px-4 md:py-3 shadow-[0_0_18px_rgba(251,191,36,0.65)]">
              <div className="text-[10px] uppercase tracking-[0.22em] text-amber-200/90 mb-1">
                Battle Record
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg md:text-xl font-bold text-amber-100">
                  {user.battleWins ?? 0}
                </span>
                <span className="text-[11px] text-amber-100/80">
                  wins
                </span>
              </div>
              <div className="text-[10px] text-amber-100/80 mt-1">
                Arena victories logged
              </div>
            </div>

            <div className="rounded-xl bg-slate-950/40 border border-fuchsia-400/50 px-3 py-2.5 md:px-4 md:py-3 shadow-[0_0_18px_rgba(232,121,249,0.65)] col-span-2 md:col-span-1">
              <div className="text-[10px] uppercase tracking-[0.22em] text-fuchsia-200/90 mb-1">
                Badge Set
              </div>
              <div className="flex flex-wrap gap-1.5">
                {badges.length ? (
                  badges.slice(0, 3).map((badge) => (
                    <Badge
                      key={badge.id || badge.name}
                      variant="outline"
                      className="border-fuchsia-300/80 text-fuchsia-100 bg-fuchsia-500/10 text-[10px] font-normal"
                    >
                      {badge.icon ? `${badge.icon} ` : null}
                      {badge.name}
                    </Badge>
                  ))
                ) : (
                  <span className="text-[11px] text-fuchsia-100/80">
                    No badges yet — first mission awaits.
                  </span>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default PlayerIdCard;

