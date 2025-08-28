import React, { useState } from 'react';
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Tabs,
  Tab,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  useTheme,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Alert,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  People,
  AttachMoney,
  ShoppingCart,
  Assessment,
  Star,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';

const Analytics = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('year');

  const keyMetrics = [
    {
      title: 'Average Revenue per User',
      value: '$156.80',
      change: '+12.5%',
      trend: 'up',
      icon: <AttachMoney />,
      color: 'success',
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: '+0.8%',
      trend: 'up',
      icon: <TrendingUp />,
      color: 'primary',
    },
    {
      title: 'Customer Retention',
      value: '87.3%',
      change: '+2.1%',
      trend: 'up',
      icon: <People />,
      color: 'info',
    },
    {
      title: 'Sales Growth',
      value: '24.7%',
      change: '+5.2%',
      trend: 'up',
      icon: <ShoppingCart />,
      color: 'warning',
    },
  ];

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const renderKeyMetrics = () => (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      {keyMetrics.map((metric, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar
                  sx={{
                    bgcolor: `${metric.color}.light`,
                    color: `${metric.color}.main`,
                    mr: 2,
                  }}
                >
                  {metric.icon}
                </Avatar>
                <Box>
                  <Typography variant="h6" component="div">
                    {metric.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {metric.title}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {metric.trend === 'up' ? (
                  <TrendingUp color="success" sx={{ mr: 1 }} />
                ) : (
                  <TrendingDown color="error" sx={{ mr: 1 }} />
                )}
                <Typography
                  variant="body2"
                  color={metric.trend === 'up' ? 'success.main' : 'error.main'}
                >
                  {metric.change}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  const renderInsights = () => (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Business Insights
        </Typography>
        <Box sx={{ mb: 2 }}>
          <Alert severity="info" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>Revenue Growth:</strong> Your revenue has increased by 24.7% this quarter, 
              primarily driven by strong performance in the Electronics category.
            </Typography>
          </Alert>
          <Alert severity="success" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>Customer Retention:</strong> Your retention rate of 87.3% is above industry 
              average. Consider implementing a loyalty program to further improve this metric.
            </Typography>
          </Alert>
          <Alert severity="warning">
            <Typography variant="body2">
              <strong>Conversion Optimization:</strong> While your conversion rate is improving, 
              there's still room for optimization. Consider A/B testing your checkout process.
            </Typography>
          </Alert>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Hero Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Business Analytics
        </Typography>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          Discover actionable insights from your business data
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
          <FormControl sx={{ minWidth: 120, mr: 2 }}>
            <InputLabel>Time Range</InputLabel>
            <Select
              value={timeRange}
              label="Time Range"
              onChange={(e) => setTimeRange(e.target.value)}
            >
              <MenuItem value="month">Last Month</MenuItem>
              <MenuItem value="quarter">Last Quarter</MenuItem>
              <MenuItem value="year">Last Year</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      {/* Key Metrics */}
      {renderKeyMetrics()}

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab label="Overview" />
          <Tab label="Sales Trends" />
          <Tab label="Customer Insights" />
        </Tabs>
      </Box>

      {/* Tab Content */}
      {activeTab === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Analytics Overview
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  This is the overview tab. Here you would see comprehensive analytics data 
                  including charts, trends, and key performance indicators.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeTab === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Sales Trends
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  This tab shows detailed sales trends and performance metrics over time.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeTab === 2 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Customer Insights
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  This tab provides detailed customer analytics and behavioral insights.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Insights Section */}
      <Grid container spacing={3} sx={{ mt: 3 }}>
        <Grid item xs={12}>
          {renderInsights()}
        </Grid>
      </Grid>
    </Box>
  );
};

export default Analytics; 