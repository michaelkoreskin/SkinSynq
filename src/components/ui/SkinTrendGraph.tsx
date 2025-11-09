import React, { useMemo } from "react";
import { View, Text, Dimensions } from "react-native";
import Svg, { Path, Circle, Line as SvgLine, Text as SvgText } from "react-native-svg";
import { TrackingEntry, SkinCondition } from "../../types";
import { format, subDays } from "date-fns";

interface SkinTrendGraphProps {
  entries: TrackingEntry[];
  className?: string;
}

// Calculate skin score from skin conditions
const calculateSkinScore = (conditions?: SkinCondition[]): number => {
  if (!conditions || conditions.length === 0) return 5; // Neutral score if no data

  // Scoring system: lower is worse, higher is better (1-10 scale)
  const conditionScores: Record<SkinCondition, number> = {
    clear: 10,
    oily: 6,
    dry: 6,
    sensitive: 5,
    breakout: 3,
    irritated: 2,
  };

  // Average score if multiple conditions
  const scores = conditions.map(c => conditionScores[c] || 5);
  const avgScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;

  return avgScore;
};

// Get skin score label
const getScoreLabel = (score: number): string => {
  if (score >= 9) return "Excellent";
  if (score >= 7) return "Good";
  if (score >= 5) return "Fair";
  if (score >= 3) return "Poor";
  return "Very Poor";
};

export function SkinTrendGraph({ entries, className = "" }: SkinTrendGraphProps) {
  const width = Dimensions.get("window").width - 48; // Account for padding

  // Process data for the last 30 days
  const chartData = useMemo(() => {
    const today = new Date();
    const thirtyDaysAgo = subDays(today, 29);

    const data: { x: Date; y: number; date: string }[] = [];

    // Create data points for last 30 days
    for (let i = 0; i < 30; i++) {
      const date = subDays(today, 29 - i);
      const dateString = format(date, "yyyy-MM-dd");

      // Find entry for this date
      const entry = entries.find(e => e.date === dateString);

      if (entry) {
        const conditions = entry.skinConditions || (entry.skinCondition ? [entry.skinCondition] : undefined);
        const score = calculateSkinScore(conditions);
        data.push({
          x: date,
          y: score,
          date: dateString
        });
      }
    }

    return data;
  }, [entries]);

  // Calculate average score
  const averageScore = useMemo(() => {
    if (chartData.length === 0) return 0;
    const sum = chartData.reduce((acc, d) => acc + d.y, 0);
    return (sum / chartData.length).toFixed(1);
  }, [chartData]);

  // Calculate trend (comparing first half to second half)
  const trend = useMemo(() => {
    if (chartData.length < 4) return "stable";

    const midpoint = Math.floor(chartData.length / 2);
    const firstHalf = chartData.slice(0, midpoint);
    const secondHalf = chartData.slice(midpoint);

    const firstAvg = firstHalf.reduce((acc, d) => acc + d.y, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((acc, d) => acc + d.y, 0) / secondHalf.length;

    const diff = secondAvg - firstAvg;

    if (diff > 0.5) return "improving";
    if (diff < -0.5) return "declining";
    return "stable";
  }, [chartData]);

  const getTrendIcon = () => {
    if (trend === "improving") return "↗";
    if (trend === "declining") return "↘";
    return "→";
  };

  const getTrendColor = () => {
    if (trend === "improving") return "#16a34a";
    if (trend === "declining") return "#dc2626";
    return "#6b7280";
  };

  // Create SVG path from data
  const createPath = (): { linePath: string; areaPath: string; points: { x: number; y: number }[] } => {
    if (chartData.length === 0) return { linePath: "", areaPath: "", points: [] };

    const chartWidth = width - 32;
    const chartHeight = 180;
    const padding = { top: 10, bottom: 30, left: 30, right: 10 };
    const innerWidth = chartWidth - padding.left - padding.right;
    const innerHeight = chartHeight - padding.top - padding.bottom;

    // Calculate x and y positions
    const points = chartData.map((d, i) => {
      const x = padding.left + (i / (chartData.length - 1 || 1)) * innerWidth;
      const y = padding.top + innerHeight - (d.y / 10) * innerHeight;
      return { x, y };
    });

    // Create line path
    const linePath = points.map((p, i) =>
      `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`
    ).join(' ');

    // Create area path
    const areaPath = `${linePath} L ${points[points.length - 1].x},${chartHeight - padding.bottom} L ${padding.left},${chartHeight - padding.bottom} Z`;

    return { linePath, areaPath, points };
  };

  const { linePath, areaPath, points } = createPath();

  return (
    <View className={`rounded-2xl p-6 shadow-elevated ${className}`} style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}>
      {/* Header */}
      <View className="mb-4">
        <Text className="text-xl font-semibold text-black mb-1">
          Skin Score Over Time
        </Text>
        <Text className="text-sm text-black/60">
          How your habits & hormones have affected your skin
        </Text>
      </View>

      {/* Stats Row */}
      <View className="flex-row mb-6 gap-4">
        <View className="flex-1 rounded-xl p-4" style={{ backgroundColor: '#FFFFF7' }}>
          <Text className="text-xs text-black/60 mb-1">Average Score</Text>
          <Text className="text-2xl font-bold text-black">{averageScore || "—"}</Text>
          {chartData.length > 0 && averageScore !== "0" && (
            <Text className="text-xs text-black/60 mt-1">
              {getScoreLabel(parseFloat(averageScore || "0"))}
            </Text>
          )}
        </View>

        <View className="flex-1 rounded-xl p-4" style={{ backgroundColor: '#FFFFF7' }}>
          <Text className="text-xs text-black/60 mb-1">30-Day Trend</Text>
          <View className="flex-row items-center">
            <Text className="text-2xl mr-2" style={{ color: getTrendColor() }}>
              {getTrendIcon()}
            </Text>
            <Text className="text-base font-semibold text-black capitalize">
              {trend}
            </Text>
          </View>
          <Text className="text-xs text-black/60 mt-1">
            {chartData.length} days tracked
          </Text>
        </View>
      </View>

      {/* Chart */}
      {chartData.length > 0 ? (
        <View className="rounded-xl overflow-hidden p-4" style={{ backgroundColor: '#FFFFF7' }}>
          <Svg width={width - 32} height={220}>
            {/* Grid lines */}
            {[0, 2, 4, 6, 8, 10].map((tick) => {
              const y = 10 + 150 - (tick / 10) * 150;
              return (
                <SvgLine
                  key={tick}
                  x1={30}
                  y1={y}
                  x2={width - 42}
                  y2={y}
                  stroke="rgba(0, 0, 0, 0.05)"
                  strokeWidth="1"
                />
              );
            })}

            {/* Y-axis labels */}
            {[0, 2, 4, 6, 8, 10].map((tick) => {
              const y = 10 + 150 - (tick / 10) * 150;
              return (
                <SvgText
                  key={`label-${tick}`}
                  x={20}
                  y={y + 4}
                  fontSize="10"
                  fill="rgba(0, 0, 0, 0.5)"
                  textAnchor="middle"
                >
                  {tick}
                </SvgText>
              );
            })}

            {/* Area under line */}
            <Path
              d={areaPath}
              fill="rgba(1, 50, 32, 0.1)"
            />

            {/* Line */}
            <Path
              d={linePath}
              stroke="#013220"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data points */}
            {points.map((point: { x: number; y: number }, i: number) => (
              <Circle
                key={i}
                cx={point.x}
                cy={point.y}
                r="4"
                fill="#013220"
                stroke="#FFFFF7"
                strokeWidth="2"
              />
            ))}

            {/* X-axis labels (show every 5th day) */}
            {chartData.map((d, i) => {
              if (i % 5 !== 0) return null;
              const x = 30 + (i / (chartData.length - 1 || 1)) * (width - 72);
              return (
                <SvgText
                  key={`date-${i}`}
                  x={x}
                  y={190}
                  fontSize="9"
                  fill="rgba(0, 0, 0, 0.5)"
                  textAnchor="middle"
                >
                  {format(d.x, "M/d")}
                </SvgText>
              );
            })}
          </Svg>
        </View>
      ) : (
        <View className="rounded-xl p-8 items-center" style={{ backgroundColor: '#FFFFF7' }}>
          <Text className="text-base text-black/60 text-center mb-2">
            No skin data tracked yet
          </Text>
          <Text className="text-sm text-black/40 text-center">
            Start tracking your skin conditions to see your trend
          </Text>
        </View>
      )}

      {/* Score Guide */}
      {chartData.length > 0 && (
        <View className="mt-4 rounded-xl p-4" style={{ backgroundColor: 'rgba(1, 50, 32, 0.05)' }}>
          <Text className="text-xs font-semibold text-black mb-2">Score Guide</Text>
          <View className="flex-row flex-wrap gap-2">
            <Text className="text-xs text-black/70">10 = Clear</Text>
            <Text className="text-xs text-black/70">•</Text>
            <Text className="text-xs text-black/70">6-7 = Oily/Dry</Text>
            <Text className="text-xs text-black/70">•</Text>
            <Text className="text-xs text-black/70">5 = Sensitive</Text>
            <Text className="text-xs text-black/70">•</Text>
            <Text className="text-xs text-black/70">3 = Breakout</Text>
            <Text className="text-xs text-black/70">•</Text>
            <Text className="text-xs text-black/70">2 = Irritated</Text>
          </View>
        </View>
      )}
    </View>
  );
}
