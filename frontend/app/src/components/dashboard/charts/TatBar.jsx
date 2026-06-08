import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function TatBar({ data = [] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 24, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />

        <XAxis dataKey="prioridade" stroke="var(--color-muted-foreground)" fontSize={14} />
        <YAxis stroke="var(--color-muted-foreground)" fontSize={14} />

        <Tooltip
          isAnimationActive={false}
          contentStyle={{
            background: "var(--color-card)",
            border: "1px solid var(--color-border)",
            borderRadius: 8,
            fontSize: 14,
          }}
          formatter={(v) => [`${v} min`, "TAT"]}
        />

        <Bar
          dataKey="tat_medio"
          radius={[6, 6, 0, 0]}
          fill="var(--color-chart-1)"
          isAnimationActive={false}
        >
          <LabelList
            dataKey="tat_medio"
            position="top"
            formatter={(v) => {
              const h = Math.floor(v / 60);
              const m = v % 60;

              if (h > 0) {
                return `${h}h ${m}min`;
              }

              return `${m}min`;
            }}
            style={{
              fill: "var(--color-foreground)",
              fontSize: 16,
              fontWeight: 700,
            }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}