import {
    Area,
    AreaChart,
    CartesianGrid,
    Legend,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
  } from "recharts";
  
  const tooltipStyle = {
    background: "var(--color-card)",
    border: "1px solid var(--color-border)",
    borderRadius: 8,
    fontSize: 14,
  };
  
  export function EvolucaoChart({ data = [] }) {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="gExames" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.7} />
              <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0.05} />
            </linearGradient>
  
            <linearGradient id="gPedidos" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-chart-2)" stopOpacity={0.7} />
              <stop offset="100%" stopColor="var(--color-chart-2)" stopOpacity={0.05} />
            </linearGradient>
          </defs>
  
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
  
          <XAxis
            dataKey="dia"
            stroke="var(--color-muted-foreground)"
            fontSize={14}
          />
  
          <YAxis stroke="var(--color-muted-foreground)" fontSize={14} />
  
          <Tooltip contentStyle={tooltipStyle} />
  
          <Legend wrapperStyle={{ fontSize: 14 }} />
  
          <Area
            type="monotone"
            dataKey="exames"
            name="Exames"
            stroke="var(--color-chart-1)"
            fill="url(#gExames)"
            strokeWidth={3}
          />
  
          <Area
            type="monotone"
            dataKey="pedidos"
            name="Pedidos"
            stroke="var(--color-chart-2)"
            fill="url(#gPedidos)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    );
  }