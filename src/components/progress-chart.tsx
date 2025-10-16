"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { day: "Mon", thisWeek: 4000, lastWeek: 2400 },
  { day: "Tue", thisWeek: 3000, lastWeek: 1398 },
  { day: "Wed", thisWeek: 2000, lastWeek: 9800 },
  { day: "Thu", thisWeek: 2780, lastWeek: 3908 },
  { day: "Fri", thisWeek: 1890, lastWeek: 4800 },
  { day: "Sat", thisWeek: 2390, lastWeek: 3800 },
  { day: "Sun", thisWeek: 3490, lastWeek: 4300 },
];

const chartConfig = {
  thisWeek: {
    label: "This Week",
    color: "hsl(var(--primary))",
  },
  lastWeek: {
    label: "Last Week",
    color: "hsl(var(--secondary))",
  },
} satisfies ChartConfig

export function ProgressChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData} >
          <XAxis
            dataKey="day"
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value / 1000}k`}
            label={{ value: 'Volume (kg)', angle: -90, position: 'insideLeft', offset: -5, style: { textAnchor: 'middle', fill: 'hsl(var(--muted-foreground))', fontSize: 12 } }}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent
                indicator="dot"
                formatter={(value) => `${Number(value).toLocaleString()} kg`}
            />}
          />
          <Bar dataKey="thisWeek" fill="var(--color-thisWeek)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="lastWeek" fill="var(--color-lastWeek)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
