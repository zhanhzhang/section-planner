import React from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";

function currency(n) {
  if (n == null || isNaN(n)) return "";
  return "$" + Number(n).toLocaleString();
}

export default function ResultsChart({ data }) {
  const series = Array.isArray(data) ? data.map(d => ({
    age: d.age,
    balance: Number(d.balance || 0),
  })) : [];

  if (!series.length) {
    return <div style={{padding: 8, fontSize: 14, color: '#666'}}>No data to chart yet. Run a calculation first.</div>;
  }

  return (
    <div style={{ width: "100%", height: 360 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={series} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="age" 
            tickMargin={8} 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            tickFormatter={(v) => (v/1000).toFixed(0) + "k"} 
            width={60} 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <Tooltip 
            formatter={(value) => currency(value)} 
            labelFormatter={(label) => "Age " + label}
            contentStyle={{
              backgroundColor: 'white',
              border: '2px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="balance" 
            strokeWidth={3} 
            dot={false} 
            stroke="#6366f1"
            strokeLinecap="round"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
