import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    LabelList,
  } from "recharts";
  
  export function GargalosBar({ data = [] }) {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data.slice(0, 5)}
          layout="vertical"
          margin={{ top: 10, right: 20, left: 10, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
  
          <XAxis
            type="number"
            stroke="var(--color-muted-foreground)"
            fontSize={14}
          />
  
          <YAxis
            type="category"
            dataKey="setor"
            stroke="var(--color-muted-foreground)"
            width={140}
            fontSize={14}
          />
  
          <Tooltip
            contentStyle={{
              background: "var(--color-card)",
              border: "1px solid var(--color-border)",
              borderRadius: 8,
              fontSize: 14,
            }}
            formatter={(value) => [`${value} exames`, "Volume"]}
          />
  
            <Bar dataKey="exames" radius={[0, 6, 6, 0]} fill="var(--color-warning)" isAnimationActive={false}>
            <LabelList
                dataKey="exames"
                position="right"
                style={{ fill: "var(--color-foreground)", fontSize: 16, fontWeight: 700 }}
            />
            </Bar>
        </BarChart>
      </ResponsiveContainer>
    );
  }