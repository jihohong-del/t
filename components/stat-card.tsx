"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Activity, Target, Eye, Zap } from "lucide-react"

const iconMap = {
  activity: Activity,
  target: Target,
  eye: Eye,
  zap: Zap,
}

interface StatCardProps {
  label: string
  value: string
  change: string
  trend: "up" | "down"
  icon: "activity" | "target" | "eye" | "zap"
  index: number
}

export function StatCard({ label, value, change, trend, icon, index }: StatCardProps) {
  const Icon = iconMap[icon]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.08,
        type: "spring",
        stiffness: 400,
        damping: 30,
      }}
      whileHover={{ scale: 1.02, transition: { type: "spring", stiffness: 500, damping: 20 } }}
      className="liquid-glass-interactive rounded-[20px] p-5 cursor-default group"
    >
      {/* Icon + Label */}
      <div className="flex items-center gap-2.5 mb-3">
        <div className="h-8 w-8 rounded-[8px] bg-white/5 border border-white/8 flex items-center justify-center group-hover:bg-white/8 transition-colors">
          <Icon className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
        </div>
        <p className="text-xs text-white/40 font-medium tracking-wide uppercase">{label}</p>
      </div>

      {/* Value + Change */}
      <div className="flex items-end justify-between">
        <p className="text-3xl font-semibold tracking-tight text-white/90">{value}</p>
        <div
          className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
            trend === "up"
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-rose-500/10 text-rose-400"
          }`}
        >
          {trend === "up" ? (
            <TrendingUp className="h-3 w-3" />
          ) : (
            <TrendingDown className="h-3 w-3" />
          )}
          <span>{change}</span>
        </div>
      </div>
    </motion.div>
  )
}
