import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useTheme } from '@mui/material/styles';

const SalesChart = ({ data = [] }) => {
  const theme = useTheme();

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            backgroundColor: theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: theme.shape.borderRadius,
            padding: theme.spacing(1),
            boxShadow: theme.shadows[3],
          }}
        >
          <p style={{ margin: 0, fontWeight: 600 }}>{`Month: ${label}`}</p>
          {payload.map((entry, index) => (
            <p
              key={index}
              style={{
                margin: 0,
                color: entry.color,
                fontSize: '0.875rem',
              }}
            >
              {`${entry.name}: ${
                entry.name === 'Revenue'
                  ? formatCurrency(entry.value)
                  : formatNumber(entry.value)
              }`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 20,
        }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke={theme.palette.divider}
        />
        <XAxis
          dataKey="month"
          stroke={theme.palette.text.secondary}
          fontSize={12}
        />
        <YAxis
          yAxisId="left"
          stroke={theme.palette.primary.main}
          fontSize={12}
          tickFormatter={formatCurrency}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          stroke={theme.palette.secondary.main}
          fontSize={12}
          tickFormatter={formatNumber}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="revenue"
          name="Revenue"
          stroke={theme.palette.primary.main}
          strokeWidth={2}
          dot={{ fill: theme.palette.primary.main, strokeWidth: 2, r: 4 }}
          activeDot={{ r: 6, stroke: theme.palette.primary.main, strokeWidth: 2 }}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="sales"
          name="Sales"
          stroke={theme.palette.secondary.main}
          strokeWidth={2}
          dot={{ fill: theme.palette.secondary.main, strokeWidth: 2, r: 4 }}
          activeDot={{ r: 6, stroke: theme.palette.secondary.main, strokeWidth: 2 }}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="customers"
          name="Customers"
          stroke={theme.palette.success.main}
          strokeWidth={2}
          dot={{ fill: theme.palette.success.main, strokeWidth: 2, r: 4 }}
          activeDot={{ r: 6, stroke: theme.palette.success.main, strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default SalesChart; 