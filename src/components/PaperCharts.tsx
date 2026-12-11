"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface ChartSeries {
  key: string;
  name: string;
  color: string;
}

export interface PaperChartSpec {
  id: string;
  title: string;
  caption: string;
  source: string;
  imagePath: string;
  rechartsType: string;
  xKey: string;
  series: ChartSeries[];
  data: Record<string, string | number>[];
}

function InteractiveChart({ chart }: { chart: PaperChartSpec }) {
  const seriesColors = ["#1B365D", "#6C7F93", "#9AA8B6"];
  const commonAxis = {
    stroke: "#7A7E78",
    tick: { fontSize: 11, fill: "#545852" },
    tickLine: false,
    axisLine: { stroke: "#DCE0E6" },
  };

  if (chart.rechartsType === "area") {
    return (
      <ResponsiveContainer width="100%" height={290}>
        <AreaChart data={chart.data} margin={{ top: 10, right: 16, left: 0, bottom: 8 }}>
          <CartesianGrid stroke="#ECEEF2" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey={chart.xKey} {...commonAxis} />
          <YAxis {...commonAxis} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #DCE0E6",
              borderRadius: 6,
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          {chart.series.map((s, idx) => (
            <Area
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.name}
              stroke={seriesColors[idx % seriesColors.length]}
              strokeWidth={2.2}
              fill={seriesColors[idx % seriesColors.length]}
              fillOpacity={idx === 0 ? 0.1 : 0.04}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  if (chart.rechartsType === "line") {
    return (
      <ResponsiveContainer width="100%" height={290}>
        <LineChart data={chart.data} margin={{ top: 10, right: 16, left: 0, bottom: 8 }}>
          <CartesianGrid stroke="#ECEEF2" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey={chart.xKey} {...commonAxis} />
          <YAxis {...commonAxis} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #DCE0E6",
              borderRadius: 6,
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          {chart.series.map((s, idx) => (
            <Line
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.name}
              stroke={seriesColors[idx % seriesColors.length]}
              strokeWidth={2.4}
              dot={{ r: 4, fill: seriesColors[idx % seriesColors.length] }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={290}>
      <BarChart data={chart.data} margin={{ top: 10, right: 16, left: 0, bottom: 8 }}>
        <CartesianGrid stroke="#ECEEF2" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey={chart.xKey} {...commonAxis} />
        <YAxis {...commonAxis} />
        <Tooltip
          contentStyle={{
            backgroundColor: "#FFFFFF",
            border: "1px solid #DCE0E6",
            borderRadius: 6,
            fontSize: 12,
          }}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        {chart.series.map((s, idx) => (
          <Bar
            key={s.key}
            dataKey={s.key}
            name={s.name}
            fill={seriesColors[idx % seriesColors.length]}
            radius={[4, 4, 0, 0]}
            maxBarSize={44}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

export default function PaperCharts({ charts }: { charts: PaperChartSpec[] }) {
  const [modes, setModes] = useState<Record<string, "interactive" | "figure">>({});

  return (
    <div className="paper-charts-stack">
      {charts.map((chart) => {
        const mode = modes[chart.id] ?? "interactive";
        return (
          <figure className="paper-figure-card" key={chart.id}>
            <div className="paper-figure-head">
              <div>
                <span className="figure-kicker">STATISTICAL FIGURE</span>
                <h3>{chart.title}</h3>
              </div>
              <div className="figure-mode-toggle" role="group" aria-label="View mode">
                <button
                  type="button"
                  className={mode === "interactive" ? "active" : ""}
                  onClick={() => setModes((m) => ({ ...m, [chart.id]: "interactive" }))}
                >
                  Interactive Graph
                </button>
                <button
                  type="button"
                  className={mode === "figure" ? "active" : ""}
                  onClick={() => setModes((m) => ({ ...m, [chart.id]: "figure" }))}
                >
                  Publication Plate
                </button>
              </div>
            </div>

            <div className="paper-figure-body">
              {mode === "interactive" ? (
                <InteractiveChart chart={chart} />
              ) : (
                <Image
                  src={chart.imagePath}
                  alt={chart.title}
                  width={1804}
                  height={902}
                  className="paper-figure-img"
                />
              )}
            </div>

            <figcaption className="paper-figure-caption">
              <p>{chart.caption}</p>
              <span>Source: {chart.source}</span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
