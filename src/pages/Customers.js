import React, { useEffect, useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  TextField,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Fab,
  Avatar,
  Tooltip,
  TablePagination,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Stack,
  InputAdornment,
  Checkbox,
  Tabs,
  Tab
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { customersAPI } from '../services/api';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

const statusColors = {
  active: 'success',
  inactive: 'default',
  vip: 'warning',
};

const typeLabel = (status, t) => {
  if (status === 'vip') return t('customers.vip');
  if (status === 'active' || status === 'inactive') return t('customers.regular');
  return status;
};

const Customers = () => {
  const { t, i18n } = useTranslation();

  // RTL support is now handled globally by i18n system

  // State
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [sortBy, setSortBy] = useState('name');
  const [sortDir, setSortDir] = useState('asc');
  const [activeTab, setActiveTab] = useState(0);
  const [selectedCustomers, setSelectedCustomers] = useState([]);

  // Fetch customers
  useEffect(() => {
    setLoading(true);
    customersAPI.getAll({ search, status: statusFilter })
      .then(res => {
        let data = res.data;
        // Type filter
        if (typeFilter) {
          data = data.filter(c => (typeFilter === t('customers.vip') ? c.status === 'vip' : c.status !== 'vip'));
        }
        setCustomers(data);
      })
      .finally(() => setLoading(false));
  }, [search, statusFilter, typeFilter, t]);

  // Sorting
  const sortedCustomers = useMemo(() => {
    const sorted = [...customers].sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      if (sortBy === 'name') {
        aVal = a.name.toLowerCase();
        bVal = b.name.toLowerCase();
      }
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
    });
    return sorted;
  }, [customers, sortBy, sortDir]);

  // Filter customers based on active tab
  const filteredCustomers = useMemo(() => {
    if (activeTab === 0) return sortedCustomers; // All
    if (activeTab === 1) return sortedCustomers.filter(c => c.status === 'active');
    if (activeTab === 2) return sortedCustomers.filter(c => c.status === 'inactive');
    if (activeTab === 3) return sortedCustomers.filter(c => c.status === 'vip');
    return sortedCustomers;
  }, [sortedCustomers, activeTab]);

  // Pagination
  const pagedCustomers = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredCustomers.slice(start, start + rowsPerPage);
  }, [filteredCustomers, page, rowsPerPage]);

  // Stats
  const total = customers.length;
  const active = customers.filter(c => c.status === 'active').length;
  const inactive = customers.filter(c => c.status === 'inactive').length;
  const vip = customers.filter(c => c.status === 'vip').length;
  const vipPercent = total ? Math.round((vip / total) * 100) : 0;
  const newThisMonth = customers.filter(c => dayjs(c.joinDate).isSame(dayjs(), 'month')).length;

  // Handlers
  const handleSort = (col) => {
    if (sortBy === col) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else {
      setSortBy(col);
      setSortDir('asc');
    }
  };

  const handleView = (customer) => {
    setSelectedCustomer(customer);
    setDetailsOpen(true);
  };

  const handleCloseDetails = () => {
    setDetailsOpen(false);
    setSelectedCustomer(null);
  };

  // Render
  return (
    <Box sx={{ p: { xs: 1, md: 3 } }}>
      {/* Header Section */}
      <Box mb={3}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          {t('customers.title')}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          {t('customers.subtitle', 'Manage and analyze your customer base')}
        </Typography>
      </Box>

      {/* Tabs for Segment Analysis */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
          <Tab label={`All (${total})`} />
          <Tab label={`Active (${active})`} />
          <Tab label={`Inactive (${inactive})`} />
          <Tab label={`VIP (${vip})`} />
        </Tabs>
      </Box>

      {/* Stats/Overview Panel */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={6} md={2.4}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">{t('dashboard.totalCustomers', 'Total customers')}</Typography>
            <Typography variant="h5" fontWeight={700}>{total}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={2.4}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">{t('customers.active', 'Active')}</Typography>
            <Typography variant="h5" fontWeight={700}>{active}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={2.4}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">{t('customers.inactive', 'inactive')}</Typography>
            <Typography variant="h5" fontWeight={700}>{inactive}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={2.4}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">{t('customers.vip', 'VIP')} %</Typography>
            <Typography variant="h5" fontWeight={700}>{vipPercent}%</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={2.4}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">{t('dashboard.thisMonth', 'جدید این ماه')}</Typography>
            <Typography variant="h5" fontWeight={700}>{newThisMonth}</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Filter Bar */}
      <Paper sx={{ p: 2, mb: 3, display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
        <TextField
          label={t('common.search', 'جستجو بر اساس نام، ایمیل، تلفن')}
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
        <Chip
          label={t('customers.vip', 'ویژه')}
          color={typeFilter === t('customers.vip') ? 'primary' : 'default'}
          onClick={() => setTypeFilter(typeFilter === t('customers.vip') ? '' : t('customers.vip'))}
          clickable
        />
        <Chip
          label={t('customers.regular', 'عادی')}
          color={typeFilter === t('customers.regular') ? 'primary' : 'default'}
          onClick={() => setTypeFilter(typeFilter === t('customers.regular') ? '' : t('customers.regular'))}
          clickable
        />
        <Chip
          label={t('customers.active', 'فعال')}
          color={statusFilter === 'active' ? 'primary' : 'default'}
          onClick={() => setStatusFilter(statusFilter === 'active' ? '' : 'active')}
          clickable
        />
        <Chip
          label={t('customers.inactive', 'غیرفعال')}
          color={statusFilter === 'inactive' ? 'primary' : 'default'}
          onClick={() => setStatusFilter(statusFilter === 'inactive' ? '' : 'inactive')}
          clickable
        />
        {/* Date range picker can be added here */}
      </Paper>

      {/* Bulk Actions Bar */}
      {selectedCustomers.length > 0 && (
        <Paper sx={{ p: 2, mb: 2, bgcolor: 'primary.light', color: 'primary.contrastText' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2">
              {selectedCustomers.length} customer(s) selected
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="contained"
                color="error"
                size="small"
                startIcon={<DeleteIcon />}
                onClick={() => {
                  // TODO: Implement bulk delete
                  console.log('Bulk delete:', selectedCustomers);
                }}
              >
                Delete Selected
              </Button>
              <Button
                variant="contained"
                size="small"
                onClick={() => {
                  // TODO: Implement bulk status change
                  console.log('Bulk status change:', selectedCustomers);
                }}
              >
                Change Status
              </Button>
            </Box>
          </Box>
        </Paper>
      )}

      {/* Data Table */}
      <TableContainer component={Paper} sx={{ mb: 2 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox
                  checked={selectedCustomers.length === pagedCustomers.length && pagedCustomers.length > 0}
                  indeterminate={selectedCustomers.length > 0 && selectedCustomers.length < pagedCustomers.length}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedCustomers(pagedCustomers.map(c => c.id));
                    } else {
                      setSelectedCustomers([]);
                    }
                  }}
                />
              </TableCell>
              <TableCell onClick={() => handleSort('name')} sx={{ cursor: 'pointer' }}>{t('customers.customerName', 'نام مشتری')}</TableCell>
              <TableCell onClick={() => handleSort('email')} sx={{ cursor: 'pointer' }}>{t('customers.email', 'ایمیل')}</TableCell>
              <TableCell onClick={() => handleSort('phone')} sx={{ cursor: 'pointer' }}>{t('customers.phone', 'تلفن')}</TableCell>
              <TableCell onClick={() => handleSort('joinDate')} sx={{ cursor: 'pointer' }}>{t('dashboard.registrationDate', 'تاریخ ثبت‌نام')}</TableCell>
              <TableCell>{t('customers.regular', 'نوع')}</TableCell>
              <TableCell onClick={() => handleSort('purchases')} sx={{ cursor: 'pointer' }}>{t('dashboard.totalPurchases', 'تعداد خرید')}</TableCell>
              <TableCell>{t('customers.status', 'وضعیت')}</TableCell>
              <TableCell>{t('common.actions', 'عملیات')}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : pagedCustomers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  {t('common.noData', 'داده‌ای موجود نیست')}
                </TableCell>
              </TableRow>
            ) : (
              pagedCustomers.map((customer) => (
                <TableRow key={customer.id} hover>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selectedCustomers.includes(customer.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedCustomers([...selectedCustomers, customer.id]);
                        } else {
                          setSelectedCustomers(selectedCustomers.filter(id => id !== customer.id));
                        }
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Avatar sx={{ width: 32, height: 32 }}>
                        {customer.name.split(' ').map(n => n[0]).join('')}
                      </Avatar>
                      <Typography>{customer.name}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>{customer.email}</TableCell>
                  <TableCell>{customer.phone}</TableCell>
                  <TableCell>{dayjs(customer.joinDate).format('YYYY-MM-DD')}</TableCell>
                  <TableCell>
                    <Chip label={typeLabel(customer.status, t)} color={customer.status === 'vip' ? 'warning' : 'default'} size="small" />
                  </TableCell>
                  <TableCell>{customer.purchases}</TableCell>
                  <TableCell>
                    <Chip
                      label={t(`customers.${customer.status}`, customer.status)}
                      color={statusColors[customer.status] || 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Tooltip title={t('common.view', 'مشاهده')}>
                      <IconButton onClick={() => handleView(customer)} size="small">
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
        count={filteredCustomers.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={e => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
        rowsPerPageOptions={[5, 10, 25]}
        labelRowsPerPage={t('common.rowsPerPage', 'rowsPerPage')}
      />

      {/* Floating Add Customer Button */}
      <Fab color="primary" aria-label="add" sx={{ position: 'fixed', bottom: 32, right: 32 }}>
        <AddIcon />
      </Fab>

      {/* Customer Details Modal */}
      <Dialog open={detailsOpen} onClose={handleCloseDetails} maxWidth="sm" fullWidth>
        <DialogTitle>{t('common.details', 'جزئیات مشتری')}</DialogTitle>
        <DialogContent dividers>
          {selectedCustomer && (
            <Box>
              <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                <Avatar sx={{ width: 56, height: 56 }}>
                  {selectedCustomer.name.split(' ').map(n => n[0]).join('')}
                </Avatar>
                <Box>
                  <Typography variant="h6">{selectedCustomer.name}</Typography>
                  <Typography color="text.secondary">{selectedCustomer.email}</Typography>
                  <Typography color="text.secondary">{selectedCustomer.phone}</Typography>
                </Box>
              </Stack>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">{t('customers.status', 'وضعیت')}</Typography>
                  <Chip label={t(`customers.${selectedCustomer.status}`, selectedCustomer.status)} color={statusColors[selectedCustomer.status] || 'default'} size="small" />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">{t('customers.regular', 'نوع')}</Typography>
                  <Chip label={typeLabel(selectedCustomer.status, t)} color={selectedCustomer.status === 'vip' ? 'warning' : 'default'} size="small" />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">{t('dashboard.registrationDate', 'تاریخ ثبت‌نام')}</Typography>
                  <Typography>{dayjs(selectedCustomer.joinDate).format('YYYY-MM-DD')}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">{t('dashboard.totalPurchases', 'تعداد خرید')}</Typography>
                  <Typography>{selectedCustomer.purchases}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">{t('customers.totalSpent', 'کل هزینه شده')}</Typography>
                  <Typography>{selectedCustomer.totalSpent?.toLocaleString()}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">{t('customers.lastPurchase', 'آخرین خرید')}</Typography>
                  <Typography>{selectedCustomer.lastPurchase}</Typography>
                </Grid>
              </Grid>
              <Box mt={3}>
                <Typography variant="subtitle2">{t('common.notes', 'یادداشت')}</Typography>
                <Paper variant="outlined" sx={{ p: 1, minHeight: 48, mt: 1 }}>
                  {/* Notes field (could be editable in future) */}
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

export default Customers;
