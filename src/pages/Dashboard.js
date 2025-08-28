import React from 'react';
import {
  Box,
  Grid,
  Typography,
  useTheme,
} from '@mui/material';
import {
  AttachMoney,
  ShoppingCart,
  People,
  TrendingUp,
  Assessment,
  Receipt,
  AccountCircle,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { dashboardAPI } from '../services/api';
import StatCard from '../components/dashboard/StatCard';
import ChartCard from '../components/dashboard/ChartCard';
import SalesChart from '../components/charts/SalesChart';
import RevenueChart from '../components/charts/RevenueChart';
import TopProductsChart from '../components/charts/TopProductsChart';
import CustomerGrowthChart from '../components/charts/CustomerGrowthChart';

const Dashboard = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  
  console.log('Dashboard component rendered');

  // Fetch dashboard data
  const { data: stats, isLoading: statsLoading } = useQuery(
    'dashboardStats',
    dashboardAPI.getStats,
    { refetchInterval: 30000 } // Refetch every 30 seconds
  );

  const { data: salesData, isLoading: salesLoading } = useQuery(
    'salesData',
    dashboardAPI.getSalesData,
    { refetchInterval: 60000 } // Refetch every minute
  );

  const { data: topProducts, isLoading: productsLoading } = useQuery(
    'topProducts',
    dashboardAPI.getTopProducts
  );

  const { data: customerGrowth, isLoading: growthLoading } = useQuery(
    'customerGrowth',
    dashboardAPI.getCustomerGrowth
  );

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

  const statCards = [
    {
      title: t('dashboard.totalRevenue'),
      value: stats?.totalRevenue || 0,
      icon: <AttachMoney />,
      color: 'success',
      trend: 'up',
      trendValue: stats?.revenueGrowth || 0,
      formatValue: formatCurrency,
    },
    {
      title: t('dashboard.totalSales'),
      value: stats?.totalSales || 0,
      icon: <ShoppingCart />,
      color: 'primary',
      trend: 'up',
      trendValue: stats?.monthlyGrowth || 0,
      formatValue: formatNumber,
    },
    {
      title: t('dashboard.totalCustomers'),
      value: stats?.totalCustomers || 0,
      icon: <People />,
      color: 'info',
      trend: 'up',
      trendValue: stats?.customerGrowth || 0,
      formatValue: formatNumber,
    },
    {
      title: t('dashboard.totalProfit'),
      value: stats?.totalProfit || 0,
      icon: <TrendingUp />,
      color: 'warning',
      trend: 'up',
      trendValue: stats?.profitGrowth || 0,
      formatValue: formatCurrency,
    },
  ];

  return (
    <Box sx={{ p: 3, position: 'relative' }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4 }}>
        {t('dashboard.overview')}
      </Typography>

      {/* Stat Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <StatCard
              title={card.title}
              value={card.value}
              icon={card.icon}
              color={card.color}
              trend={card.trend}
              trendValue={card.trendValue}
              formatValue={card.formatValue}
              loading={statsLoading}
            />
          </Grid>
        ))}
      </Grid>

      {/* Charts Grid */}
      <Grid container spacing={3}>
        {/* Sales Performance Chart */}
        <Grid item xs={12} lg={8}>
          <ChartCard
            title={t('dashboard.salesPerformance')}
            subtitle="Monthly sales performance over the last 12 months"
            height={400}
            loading={salesLoading}
          >
            <SalesChart data={salesData} />
          </ChartCard>
        </Grid>

        {/* Top Products Chart */}
        <Grid item xs={12} lg={4}>
          <ChartCard
            title={t('dashboard.topProducts')}
            subtitle="Best performing products by revenue"
            height={400}
            loading={productsLoading}
          >
            <TopProductsChart data={topProducts} />
          </ChartCard>
        </Grid>

        {/* Revenue vs Expenses Chart */}
        <Grid item xs={12} lg={6}>
          <ChartCard
            title={t('dashboard.revenueVsExpenses')}
            subtitle="Revenue and expenses comparison"
            height={350}
            loading={salesLoading}
          >
            <RevenueChart data={salesData} />
          </ChartCard>
        </Grid>

        {/* Customer Growth Chart */}
        <Grid item xs={12} lg={6}>
          <ChartCard
            title={t('dashboard.customerGrowth')}
            subtitle="Customer acquisition and growth trends"
            height={350}
            loading={growthLoading}
          >
            <CustomerGrowthChart data={customerGrowth} />
          </ChartCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard; 