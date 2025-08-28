import React, { useEffect, useState, useMemo } from 'react';
import {
  Box, Typography, Paper, Grid, Button, TextField, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Fab, Avatar, Tooltip, TablePagination, CircularProgress, Dialog, DialogTitle, DialogContent, DialogActions, Divider, Stack, InputAdornment, Checkbox, FormControlLabel, MenuItem, Select
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { transactionsAPI } from '../services/api';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

const statusColors = {
  completed: 'success',
  pending: 'warning',
  failed: 'error',
};

const paymentMethods = [
  { value: '', label: 'all' },
  { value: 'credit_card', label: 'creditCard' },
  { value: 'bank_transfer', label: 'bankTransfer' },
  { value: 'paypal', label: 'paypal' },
  { value: 'cash', label: 'cash' },
];

const statusOptions = [
  { value: '', label: 'all' },
  { value: 'completed', label: 'completed' },
  { value: 'pending', label: 'pending' },
  { value: 'failed', label: 'failed' },
];

const Transactions = () => {
  const { t, i18n } = useTranslation();

  // RTL support is now handled globally by i18n system

  // State
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selected, setSelected] = useState([]);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [sortBy, setSortBy] = useState('date');
  const [sortDir, setSortDir] = useState('desc');

  // Fetch transactions
  useEffect(() => {
    setLoading(true);
    transactionsAPI.getAll({ search, status: statusFilter })
      .then(res => {
        let data = res.data;
        // Payment method filter
        if (paymentFilter) {
          data = data.filter(tx => tx.paymentMethod === paymentFilter);
        }
        // Date range filter
        if (dateRange.start && dateRange.end) {
          data = data.filter(tx => {
            const txDate = dayjs(tx.date);
            return txDate.isAfter(dayjs(dateRange.start).subtract(1, 'day')) && txDate.isBefore(dayjs(dateRange.end).add(1, 'day'));
          });
        }
        setTransactions(data);
      })
      .finally(() => setLoading(false));
  }, [search, statusFilter, paymentFilter, dateRange]);

  // Sorting
  const sortedTransactions = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      if (sortBy === 'date') {
        aVal = new Date(a.date);
        bVal = new Date(b.date);
      }
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
    });
    return sorted;
  }, [transactions, sortBy, sortDir]);

  // Pagination
  const pagedTransactions = useMemo(() => {
    const start = page * rowsPerPage;
    return sortedTransactions.slice(start, start + rowsPerPage);
  }, [sortedTransactions, page, rowsPerPage]);

  // Stats
  const total = transactions.length;
  const totalAmount = transactions.reduce((sum, tx) => sum + (tx.amount || 0), 0);
  const completed = transactions.filter(tx => tx.status === 'completed').length;
  const failed = transactions.filter(tx => tx.status === 'failed').length;
  const successRate = total ? Math.round((completed / total) * 100) : 0;

  // Handlers
  const handleSort = (col) => {
    if (sortBy === col) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else {
      setSortBy(col);
      setSortDir('asc');
    }
  };

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(pagedTransactions.map(tx => tx.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelect = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  };

  const handleView = (tx) => {
    setSelectedTransaction(tx);
    setDetailsOpen(true);
  };

  const handleCloseDetails = () => {
    setDetailsOpen(false);
    setSelectedTransaction(null);
  };

  // Export CSV (simple)
  const handleExport = () => {
    const header = ['ID', 'Date', 'Customer', 'Amount', 'Payment', 'Status'];
    const rows = transactions.map(tx => [tx.id, tx.date, tx.customerName, tx.amount, tx.paymentMethod, tx.status]);
    const csv = [header, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Render
  return (
    <Box sx={{ p: { xs: 1, md: 3 } }}>
      {/* Header Section */}
      <Box mb={3}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          {t('transactions.title', 'تراکنش‌ها')}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          {t('transactions.subtitle','Review and manage all sales and payment transactions' )}
        </Typography>
      </Box>

      {/* Stats/Overview Panel */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={6} md={2.4}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">{t('transactions.total','Total transactions')}</Typography>
            <Typography variant="h5" fontWeight={700}>{total}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={2.4}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">{t('transactions.totalAmount','Total amount')}</Typography>
            <Typography variant="h5" fontWeight={700}>{totalAmount.toLocaleString()}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={2.4}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">{t('transactions.successRate', 'Success rate')}</Typography>
            <Typography variant="h5" fontWeight={700}>{successRate}%</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={2.4}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">{t('transactions.failed', 'unsuccessful')}</Typography>
            <Typography variant="h5" fontWeight={700}>{failed}</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Filter/Search Bar */}
      <Paper sx={{ p: 2, mb: 3, display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
        <TextField
          label={t('common.search', 'جستجو بر اساس شناسه یا نام مشتری')}
          variant="outlined"
          size="small"
          value={search}
          onChange={e => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: 220 }}
        />
        <Select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          size="small"
          displayEmpty
        >
          {statusOptions.map(opt => (
            <MenuItem key={opt.value} value={opt.value}>{t(`transactions.${opt.label}`, opt.label)}</MenuItem>
          ))}
        </Select>
        <Select
          value={paymentFilter}
          onChange={e => setPaymentFilter(e.target.value)}
          size="small"
          displayEmpty
        >
          {paymentMethods.map(opt => (
            <MenuItem key={opt.value} value={opt.value}>{t(`transactions.${opt.label}`, opt.label)}</MenuItem>
          ))}
        </Select>
        <TextField
          label={t('transactions.startDate','from date' )}
          type="date"
          size="small"
          value={dateRange.start}
          onChange={e => setDateRange(r => ({ ...r, start: e.target.value }))}
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          label={t('transactions.endDate','till date')}
          type="date"
          size="small"
          value={dateRange.end}
          onChange={e => setDateRange(r => ({ ...r, end: e.target.value }))}
          InputLabelProps={{ shrink: true }}
        />
        <Button variant="outlined" startIcon={<FileDownloadIcon />} onClick={handleExport}>
          {t('common.export', 'output')}
        </Button>
      </Paper>

      {/* Transactions Table */}
      <TableContainer component={Paper} sx={{ mb: 2 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox
                  indeterminate={selected.length > 0 && selected.length < pagedTransactions.length}
                  checked={pagedTransactions.length > 0 && selected.length === pagedTransactions.length}
                  onChange={handleSelectAll}
                />
              </TableCell>
              <TableCell onClick={() => handleSort('id')} sx={{ cursor: 'pointer' }}>{t('transactions.transactionId', 'شناسه')}</TableCell>
              <TableCell onClick={() => handleSort('date')} sx={{ cursor: 'pointer' }}>{t('transactions.date', 'تاریخ')}</TableCell>
              <TableCell>{t('transactions.customer', 'مشتری')}</TableCell>
              <TableCell onClick={() => handleSort('amount')} sx={{ cursor: 'pointer' }}>{t('transactions.amount', 'مبلغ')}</TableCell>
              <TableCell>{t('transactions.paymentMethod', 'روش پرداخت')}</TableCell>
              <TableCell>{t('transactions.status', 'وضعیت')}</TableCell>
              <TableCell>{t('common.actions', 'Operation')}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : pagedTransactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  {t('common.noData', 'داده‌ای موجود نیست')}
                </TableCell>
              </TableRow>
            ) : (
              pagedTransactions.map((tx) => (
                <TableRow key={tx.id} hover selected={selected.includes(tx.id)}>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selected.includes(tx.id)}
                      onChange={() => handleSelect(tx.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <Tooltip title={tx.id}>
                      <span>{tx.id.length > 8 ? tx.id.slice(0, 8) + '…' : tx.id}</span>
                    </Tooltip>
                  </TableCell>
                  <TableCell>{dayjs(tx.date).format('YYYY-MM-DD HH:mm')}</TableCell>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Avatar sx={{ width: 28, height: 28 }}>{tx.customerName?.split(' ').map(n => n[0]).join('')}</Avatar>
                      <Typography>{tx.customerName}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>{tx.amount?.toLocaleString()}</TableCell>
                  <TableCell>{t(`transactions.${tx.paymentMethod}`, tx.paymentMethod)}</TableCell>
                  <TableCell>
                    <Chip
                      label={t(`transactions.${tx.status}`, tx.status)}
                      color={statusColors[tx.status] || 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Tooltip title={t('common.view', 'مشاهده')}>
                      <IconButton onClick={() => handleView(tx)} size="small">
                        <VisibilityIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title={t('common.edit', 'ویرایش')}>
                      <IconButton size="small">
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title={t('common.delete', 'حذف')}>
                      <IconButton size="small">
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={transactions.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={e => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
        rowsPerPageOptions={[5, 10, 25]}
        labelRowsPerPage={t('common.rowsPerPage', 'rowsPerPage')}
      />

      {/* Floating Add Transaction Button (optional) */}
      <Fab color="primary" aria-label="add" sx={{ position: 'fixed', bottom: 32, right: 32 }}>
        <AddIcon />
      </Fab>

      {/* Transaction Details Modal */}
      <Dialog open={detailsOpen} onClose={handleCloseDetails} maxWidth="sm" fullWidth>
        <DialogTitle>{t('transactions.details', 'جزئیات تراکنش')}</DialogTitle>
        <DialogContent dividers>
          {selectedTransaction && (
            <Box>
              <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                <Avatar sx={{ width: 56, height: 56 }}>
                  {selectedTransaction.customerName?.split(' ').map(n => n[0]).join('')}
                </Avatar>
                <Box>
                  <Typography variant="h6">{selectedTransaction.customerName}</Typography>
                  <Typography color="text.secondary">{selectedTransaction.id}</Typography>
                </Box>
              </Stack>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">{t('transactions.amount', 'مبلغ')}</Typography>
                  <Typography>{selectedTransaction.amount?.toLocaleString()}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">{t('transactions.status', 'وضعیت')}</Typography>
                  <Chip label={t(`transactions.${selectedTransaction.status}`, selectedTransaction.status)} color={statusColors[selectedTransaction.status] || 'default'} size="small" />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">{t('transactions.paymentMethod', 'روش پرداخت')}</Typography>
                  <Typography>{t(`transactions.${selectedTransaction.paymentMethod}`, selectedTransaction.paymentMethod)}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">{t('transactions.date', 'تاریخ')}</Typography>
                  <Typography>{dayjs(selectedTransaction.date).format('YYYY-MM-DD HH:mm')}</Typography>
                </Grid>
              </Grid>
              <Box mt={3}>
                <Typography variant="subtitle2">{t('common.notes', 'یادداشت')}</Typography>
                <Paper variant="outlined" sx={{ p: 1, minHeight: 48, mt: 1 }}>
                  <Typography color="text.secondary">{t('common.noNotes', 'یادداشتی ثبت نشده است.')}</Typography>
                </Paper>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDetails}>{t('common.close', 'بستن')}</Button>
          <Button variant="contained">{t('common.edit', 'ویرایش')}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Transactions;



