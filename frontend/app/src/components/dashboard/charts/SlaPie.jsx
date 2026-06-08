import {
    Cell,
    Legend,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
  } from "recharts";
  
  const COLORS = [
    "var(--color-success)",
    "var(--color-warning)",
    "var(--color-danger)",
  ];
  
  export function SlaPie({ data = [] }) {
    const total = data.reduce((acc, d) => acc + d.value, 0);
  
    const dentro = data.find(d => d.name === "Dentro SLA")?.value ?? 0;
  
    return (
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={70}
            outerRadius={110}
            paddingAngle={3}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
  
          
          <text
            x="50%"
            y="45%"
            textAnchor="middle"
            className="fill-foreground text-3xl font-bold"
            >
            {dentro}%
          </text>
  
          <text
            x="50%"
            y="60%"
            textAnchor="middle"
            className="fill-muted-foreground text-sm"
          >
            SLA Cumprido
          </text>
  
          <Tooltip
            formatter={(value) => [`${value}%`, ""]}
            contentStyle={{
              background: "var(--color-card)",
              border: "1px solid var(--color-border)",
              borderRadius: 8,
              fontSize: 14,
            }}
          />
  
          <Legend wrapperStyle={{ fontSize: 14 }} />
        </PieChart>
      </ResponsiveContainer>
    );
  }