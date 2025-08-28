import React, { useEffect, useState, useMemo } from 'react';
import {
  Box, Typography, Paper, Grid, Button, TextField, Tabs, Tab, MenuItem, Select, InputLabel, FormControl, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, CircularProgress, Divider, IconButton, Tooltip
} from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';

// --- MOCK REPORT DATA (realistic, easy to replace) ---
const MOCK_SALES_BY_MONTH = [
  { month: 'فروردین', revenue: 120_000_000, sales: 320, customers: 210 },
  { month: 'اردیبهشت', revenue: 135_500_000, sales: 350, customers: 225 },
  { month: 'خرداد', revenue: 110_200_000, sales: 295, customers: 200 },
  { month: 'تیر', revenue: 148_000_000, sales: 410, customers: 260 },
  { month: 'مرداد', revenue: 160_000_000, sales: 430, customers: 275 },
  { month: 'شهریور', revenue: 142_500_000, sales: 390, customers: 240 },
];

const MOCK_REVENUE_BY_PRODUCT = [
  { name: 'پکیج طلایی', sales: 120, revenue: 48_000_000 },
  { name: 'پکیج نقره‌ای', sales: 180, revenue: 54_000_000 },
  { name: 'پکیج برنزی', sales: 220, revenue: 44_000_000 },
  { name: 'سرویس ویژه', sales: 60, revenue: 38_000_000 },
];

const MOCK_TOP_CUSTOMERS = [
  { name: 'علی رضایی', purchases: 38, total: 19_500_000 },
  { name: 'مریم احمدی', purchases: 32, total: 17_200_000 },
  { name: 'سارا محمدی', purchases: 29, total: 15_800_000 },
  { name: 'حسین موسوی', purchases: 27, total: 14_400_000 },
];

const MOCK_PAYMENT_METHODS = [
  { method: 'کارت بانکی', count: 420, sum: 168_000_000 },
  { method: 'انتقال بانکی', count: 110, sum: 44_000_000 },
  { method: 'پرداخت نقدی', count: 60, sum: 18_000_000 },
  { method: 'پی‌پال', count: 35, sum: 12_500_000 },
];

const MOCK_DAILY_TRENDS = [
  { date: '1403-01-01', value: 2_000_000 },
  { date: '1403-01-02', value: 2_500_000 },
  { date: '1403-01-03', value: 3_200_000 },
  { date: '1403-01-04', value: 2_800_000 },
  { date: '1403-01-05', value: 3_600_000 },
  { date: '1403-01-06', value: 3_100_000 },
  { date: '1403-01-07', value: 2_900_000 },
];

const reportTypes = [
  { value: 'salesByMonth', label: 'reports.salesByMonth' },
  { value: 'revenueByProduct', label: 'reports.revenueByProduct' },
  { value: 'topCustomers', label: 'reports.topCustomers' },
  { value: 'paymentMethods', label: 'reports.paymentMethods' },
  { value: 'dailyTrends', label: 'reports.dailyTrends' },
];

const Reports = () => {
  const { t, i18n } = useTranslation();
  const [tab, setTab] = useState('salesByMonth');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // RTL support is now handled globally by i18n system

  // Generate report (mock)
  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      if (tab === 'salesByMonth') {
        setReportData(MOCK_SALES_BY_MONTH);
      } else if (tab === 'revenueByProduct') {
        setReportData(MOCK_REVENUE_BY_PRODUCT);
      } else if (tab === 'topCustomers') {
        setReportData(MOCK_TOP_CUSTOMERS);
      } else if (tab === 'paymentMethods') {
        setReportData(MOCK_PAYMENT_METHODS);
      } else if (tab === 'dailyTrends') {
        setReportData(MOCK_DAILY_TRENDS);
      }
      setLoading(false);
    }, 600);
  };

  // Export CSV (simple)
  const handleExport = () => {
    let header = [];
    let rows = [];
    if (tab === 'salesByMonth') {
      header = [t('reports.month', 'ماه'), t('reports.revenue', 'درآمد'), t('reports.sales', 'فروش'), t('reports.customers', 'مشتری')];
      rows = reportData.map(r => [r.month, r.revenue, r.sales, r.customers]);
    } else if (tab === 'revenueByProduct') {
      header = [t('reports.product', 'محصول'), t('reports.sales', 'فروش'), t('reports.revenue', 'درآمد')];
      rows = reportData.map(r => [r.name, r.sales, r.revenue]);
    } else if (tab === 'topCustomers') {
      header = [t('reports.customer', 'مشتری'), t('reports.purchases', 'تعداد خرید'), t('reports.total', 'جمع کل')];
      rows = reportData.map(r => [r.name, r.purchases, r.total]);
    } else if (tab === 'paymentMethods') {
      header = [t('reports.method', 'روش پرداخت'), t('reports.count', 'تعداد'), t('reports.sum', 'جمع کل')];
      rows = reportData.map(r => [r.method, r.count, r.sum]);
    } else if (tab === 'dailyTrends') {
      header = [t('reports.date', 'تاریخ'), t('reports.value', 'مقدار')];
      rows = reportData.map(r => [r.date, r.value]);
    }
    const csv = [header, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Pagination
  const pagedData = useMemo(() => {
    const start = page * rowsPerPage;
    return reportData.slice(start, start + rowsPerPage);
  }, [reportData, page, rowsPerPage]);

  // Summary cards (mock)
  const summary = useMemo(() => {
    if (tab === 'salesByMonth') {
      const totalRevenue = reportData.reduce((sum, r) => sum + (r.revenue || 0), 0);
      const totalSales = reportData.reduce((sum, r) => sum + (r.sales || 0), 0);
      return [
        { label: t('reports.totalRevenue', 'totalRevenue'), value: totalRevenue.toLocaleString() },
        { label: t('reports.totalSales', 'totalSales'), value: totalSales.toLocaleString() },
      ];
    } else if (tab === 'revenueByProduct') {
      const topProduct = reportData.reduce((max, r) => (r.revenue > (max?.revenue || 0) ? r : max), {});
      return [
        { label: t('reports.topProduct', 'محصول برتر'), value: topProduct.name || '-' },
        { label: t('reports.topRevenue', 'بیشترین درآمد'), value: topProduct.revenue?.toLocaleString() || '-' },
      ];
    } else if (tab === 'topCustomers') {
      const topCustomer = reportData.reduce((max, r) => (r.total > (max?.total || 0) ? r : max), {});
      return [
        { label: t('reports.topCustomer', 'مشتری برتر'), value: topCustomer.name || '-' },
        { label: t('reports.topTotal', 'بیشترین خرید'), value: topCustomer.total?.toLocaleString() || '-' },
      ];
    } else if (tab === 'paymentMethods') {
      const maxMethod = reportData.reduce((max, r) => (r.count > (max?.count || 0) ? r : max), {});
      return [
        { label: t('reports.mostUsedMethod', 'محبوب‌ترین روش'), value: maxMethod.method || '-' },
        { label: t('reports.mostUsedCount', 'تعداد استفاده'), value: maxMethod.count?.toLocaleString() || '-' },
      ];
    } else if (tab === 'dailyTrends') {
      const maxDay = reportData.reduce((max, r) => (r.value > (max?.value || 0) ? r : max), {});
      return [
        { label: t('reports.maxDay', 'بیشترین مقدار روزانه'), value: maxDay.value?.toLocaleString() || '-' },
        { label: t('reports.maxDayDate', 'تاریخ'), value: maxDay.date || '-' },
      ];
    }
    return [];
  }, [tab, reportData, t]);

  // Render
  return (
    <Box sx={{ p: { xs: 1, md: 3 } }}>
      {/* Header Section */}
      <Box mb={3}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          {t('reports.title', 'reports')}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          {t('reports.subtitle','Analyze your business, create custom reports, and export.')}
        </Typography>
      </Box>

      {/* Tabs for report types */}
      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{ mb: 2 }}
      >
        {reportTypes.map(rt => (
          <Tab key={rt.value} value={rt.value} label={t(rt.label)} />
        ))}
      </Tabs>

      {/* Filter Panel */}
      <Paper sx={{ p: 2, mb: 3, display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>{t('reports.reportType', 'نوع گزارش')}</InputLabel>
          <Select
            value={tab}
            label={t('reports.reportType', 'نوع گزارش')}
            onChange={e => setTab(e.target.value)}
          >
            {reportTypes.map(rt => (
              <MenuItem key={rt.value} value={rt.value}>{t(rt.label)}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label={t('reports.startDate', 'startDate')}
          type="date"
          size="small"
          value={dateRange.start}
          onChange={e => setDateRange(r => ({ ...r, start: e.target.value }))}
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          label={t('reports.endDate', 'endDate')}
          type="date"
          size="small"
          value={dateRange.end}
          onChange={e => setDateRange(r => ({ ...r, end: e.target.value }))}
          InputLabelProps={{ shrink: true }}
        />
        {/* Add more filters as needed (customer, product, payment) */}
        <Button variant="contained" onClick={handleGenerate}>{t('reports.generate','Generate report' )}</Button>
        <Button variant="outlined" startIcon={<FileDownloadIcon />} onClick={handleExport}>
          {t('common.export', 'output')}
        </Button>
      </Paper>

      {/* Summary Cards */}
      <Grid container spacing={2} mb={2}>
        {summary.map((s, i) => (
          <Grid item xs={6} md={3} key={i}>
            <Paper sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="h6">{s.label}</Typography>
              <Typography variant="h5" fontWeight={700}>{s.value}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Report Results Section */}
      <Paper sx={{ p: 2, mb: 2 }}>
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight={120}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            {tab === 'salesByMonth' && (
              <>
                <Typography variant="h6" mb={2}>{t('reports.salesByMonth', 'salesByMonth')}</Typography>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>{t('reports.month','month' )}</TableCell>
                        <TableCell>{t('reports.revenue', 'revenue')}</TableCell>
                        <TableCell>{t('reports.sales', 'sales')}</TableCell>
                        <TableCell>{t('reports.customers', 'customers')}</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {pagedData.map((row, idx) => (
                        <TableRow key={idx}>
                          <TableCell>{row.month}</TableCell>
                          <TableCell>{row.revenue?.toLocaleString()}</TableCell>
                          <TableCell>{row.sales}</TableCell>
                          <TableCell>{row.customers}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            )}
            {tab === 'revenueByProduct' && (
              <>
                <Typography variant="h6" mb={2}>{t('reports.revenueByProduct', 'درآمد به تفکیک محصول')}</Typography>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>{t('reports.product', 'محصول')}</TableCell>
                        <TableCell>{t('reports.sales', 'فروش')}</TableCell>
                        <TableCell>{t('reports.revenue', 'درآمد')}</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {pagedData.map((row, idx) => (
                        <TableRow key={idx}>
                          <TableCell>{row.name}</TableCell>
                          <TableCell>{row.sales}</TableCell>
                          <TableCell>{row.revenue?.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            )}
            {tab === 'topCustomers' && (
              <>
                <Typography variant="h6" mb={2}>{t('reports.topCustomers', 'مشتریان برتر')}</Typography>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>{t('reports.customer', 'مشتری')}</TableCell>
                        <TableCell>{t('reports.purchases', 'تعداد خرید')}</TableCell>
                        <TableCell>{t('reports.total', 'جمع کل')}</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {pagedData.map((row, idx) => (
                        <TableRow key={idx}>
                          <TableCell>{row.name}</TableCell>
                          <TableCell>{row.purchases}</TableCell>
                          <TableCell>{row.total?.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            )}
            {tab === 'paymentMethods' && (
              <>
                <Typography variant="h6" mb={2}>{t('reports.paymentMethods', 'روش‌های پرداخت')}</Typography>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>{t('reports.method', 'روش پرداخت')}</TableCell>
                        <TableCell>{t('reports.count', 'تعداد')}</TableCell>
                        <TableCell>{t('reports.sum', 'جمع کل')}</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {pagedData.map((row, idx) => (
                        <TableRow key={idx}>
                          <TableCell>{row.method}</TableCell>
                          <TableCell>{row.count}</TableCell>
                          <TableCell>{row.sum?.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            )}
            {tab === 'dailyTrends' && (
              <>
                <Typography variant="h6" mb={2}>{t('reports.dailyTrends', 'روند روزانه')}</Typography>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>{t('reports.date', 'تاریخ')}</TableCell>
                        <TableCell>{t('reports.value', 'مقدار')}</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {pagedData.map((row, idx) => (
                        <TableRow key={idx}>
                          <TableCell>{row.date}</TableCell>
                          <TableCell>{row.value?.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            )}
          </>
        )}
        <TablePagination
          component="div"
          count={reportData.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={e => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          rowsPerPageOptions={[5, 10, 25]}
          labelRowsPerPage={t('common.rowsPerPage','rowsPerPage')}
        />
      </Paper>
    </Box>
  );
};

export default Reports;
