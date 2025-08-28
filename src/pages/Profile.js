import React, { useState, useRef } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Avatar,
  Button,
  TextField,
  Grid,
  Divider,
  Switch,
  FormControlLabel,
  Select,
  MenuItem,
  FormControl,
  InputLabel,

  List,
  ListItem,
  ListItemIcon,
  ListItemText,

  Chip,
  LinearProgress,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tooltip,
  useMediaQuery,
} from '@mui/material';
import {
  Edit as EditIcon,
  PhotoCamera,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Settings as SettingsIcon,
  Security as SecurityIcon,
  Person as PersonIcon,
  History as HistoryIcon,
  Visibility,
  VisibilityOff,
  CheckCircle,
  Error,
  Warning,
  Info,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { useTheme as useCustomTheme } from '../contexts/ThemeContext';
import { useTheme } from '@mui/material/styles';
import { formatDistanceToNow, isValid, parseISO } from 'date-fns';

// Safe date formatting utility
const safeFormatDistanceToNow = (dateString) => {
  if (!dateString) return 'Unknown';
  
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
    if (isValid(date)) {
      return formatDistanceToNow(date);
    } else {
      return 'Unknown';
    }
  } catch (error) {
    console.warn('Invalid date format:', dateString);
    return 'Unknown';
  }
};

// Safe date formatting for display
const safeFormatDate = (dateString) => {
  if (!dateString) return 'Unknown';
  
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
    if (isValid(date)) {
      return date.toLocaleDateString();
    } else {
      return 'Unknown';
    }
  } catch (error) {
    console.warn('Invalid date format:', dateString);
    return 'Unknown';
  }
};

// Password strength utility
const calculatePasswordStrength = (password) => {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  
  return {
    score,
    strength: score <= 1 ? 'weak' : score <= 2 ? 'medium' : score <= 3 ? 'strong' : 'veryStrong',
    percentage: (score / 5) * 100,
  };
};

const Profile = () => {
  const { t } = useTranslation();
  const { user, updateUser } = useAuth();
  const { mode, language, setThemeMode, setLanguage } = useCustomTheme();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const fileInputRef = useRef(null);

  // State management
  const [editMode, setEditMode] = useState(false);
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });
  const [unsavedChanges, setUnsavedChanges] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState(false);

  // Form data states
  const [profileData, setProfileData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
  });

  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  const [preferences, setPreferences] = useState({
    theme: mode,
    language: language,
    emailNotifications: user?.preferences?.emailNotifications ?? true,
    pushNotifications: user?.preferences?.pushNotifications ?? true,
    smsNotifications: user?.preferences?.smsNotifications ?? false,
  });

  // Validation errors
  const [errors, setErrors] = useState({});

  // Handle profile data changes
  const handleProfileChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
    setUnsavedChanges(true);
    
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  // Handle password data changes
  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({ ...prev, [field]: value }));
    
    // Clear error for this field
    if (errors[`password_${field}`]) {
      setErrors(prev => ({ ...prev, [`password_${field}`]: null }));
    }
  };

  // Handle preferences changes
  const handlePreferenceChange = (field, value) => {
    setPreferences(prev => ({ ...prev, [field]: value }));
    
    // Apply theme and language changes immediately
    if (field === 'theme') {
      setThemeMode(value);
    } else if (field === 'language') {
      // Use the global language changer from i18n
      setLanguage(value);
    }
  };

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  };

  const validateProfile = () => {
    const newErrors = {};
    
    if (!profileData.firstName.trim()) {
      newErrors.firstName = t('profile.fieldRequired');
    }
    if (!profileData.lastName.trim()) {
      newErrors.lastName = t('profile.fieldRequired');
    }
    if (!profileData.email.trim()) {
      newErrors.email = t('profile.fieldRequired');
    } else if (!validateEmail(profileData.email)) {
      newErrors.email = t('profile.invalidEmail');
    }
    if (profileData.phone && !validatePhone(profileData.phone)) {
      newErrors.phone = t('profile.invalidPhone');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePassword = () => {
    const newErrors = {};
    
    if (passwordData.current || passwordData.new || passwordData.confirm) {
      if (!passwordData.current) {
        newErrors.password_current = t('profile.fieldRequired');
      }
      if (!passwordData.new) {
        newErrors.password_new = t('profile.fieldRequired');
      } else {
        const strength = calculatePasswordStrength(passwordData.new);
        if (strength.score < 3) {
          newErrors.password_new = t('profile.passwordRequirements');
        }
      }
      if (!passwordData.confirm) {
        newErrors.password_confirm = t('profile.fieldRequired');
      } else if (passwordData.new !== passwordData.confirm) {
        newErrors.password_confirm = t('profile.passwordsDoNotMatch');
      }
    }
    
    setErrors(prev => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  // Handle avatar upload
  const handleAvatarUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleProfileChange('avatar', e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Save profile changes
  const handleSaveProfile = () => {
    if (validateProfile()) {
      updateUser(profileData);
      setEditMode(false);
      setUnsavedChanges(false);
      setSnackbar({
        open: true,
        message: t('profile.profileSaved'),
        severity: 'success',
      });
    }
  };

  // Save password changes
  const handleSavePassword = () => {
    if (validatePassword()) {
      // In a real app, you would call an API to change the password
      setPasswordData({ current: '', new: '', confirm: '' });
      setSnackbar({
        open: true,
        message: t('profile.passwordSaved'),
        severity: 'success',
      });
    }
  };

  // Save preferences
  const handleSavePreferences = () => {
    // Update user preferences
    updateUser({ preferences });
    setSnackbar({
      open: true,
      message: t('profile.preferencesSaved'),
      severity: 'success',
    });
  };

  // Handle edit mode toggle
  const handleEditToggle = () => {
    if (editMode && unsavedChanges) {
      setConfirmDialog(true);
    } else {
      setEditMode(!editMode);
      if (!editMode) {
        // Reset form data when entering edit mode
        setProfileData({
          firstName: user?.firstName || '',
          lastName: user?.lastName || '',
          email: user?.email || '',
          phone: user?.phone || '',
          location: user?.location || '',
          bio: user?.bio || '',
          avatar: user?.avatar || '',
        });
      }
    }
  };

  // Handle discard changes
  const handleDiscardChanges = () => {
    setEditMode(false);
    setUnsavedChanges(false);
    setConfirmDialog(false);
    setErrors({});
    setProfileData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      location: user?.location || '',
      bio: user?.bio || '',
      avatar: user?.avatar || '',
    });
  };

  // Get activity icon
  const getActivityIcon = (type) => {
    switch (type) {
      case 'settings':
        return <SettingsIcon />;
      case 'profile':
        return <PersonIcon />;
      case 'view':
        return <Visibility />;
      case 'report':
        return <HistoryIcon />;
      default:
        return <Info />;
    }
  };

  // Password strength component
  const PasswordStrengthIndicator = ({ password }) => {
    if (!password) return null;
    
    const { strength, percentage } = calculatePasswordStrength(password);
    const strengthColors = {
      weak: 'error',
      medium: 'warning',
      strong: 'info',
      veryStrong: 'success',
    };
    
    return (
      <Box sx={{ mt: 1 }}>
        <LinearProgress
          variant="determinate"
          value={percentage}
          color={strengthColors[strength]}
          sx={{ height: 6, borderRadius: 3 }}
        />
        <Typography variant="caption" color={`${strengthColors[strength]}.main`} sx={{ mt: 0.5 }}>
          {t(`profile.${strength}`)}
        </Typography>
      </Box>
    );
  };

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {t('profile.title')}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {t('profile.subtitle')}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Profile Overview */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
              <Avatar
                src={profileData.avatar}
                sx={{ width: 120, height: 120, mx: 'auto', mb: 2 }}
              />
              {editMode && (
                <IconButton
                  sx={{
                    position: 'absolute',
                    bottom: 16,
                    right: -8,
                    backgroundColor: 'primary.main',
                    color: 'primary.contrastText',
                    '&:hover': {
                      backgroundColor: 'primary.dark',
                    },
                  }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <PhotoCamera />
                </IconButton>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleAvatarUpload}
              />
            </Box>

            <Typography variant="h5" gutterBottom>
              {`${user?.firstName} ${user?.lastName}`}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {user?.email}
            </Typography>
            <Chip
              label={user?.role?.toUpperCase()}
              color="primary"
              size="small"
              sx={{ mb: 2 }}
            />

            <Divider sx={{ my: 2 }} />

            <Box sx={{ textAlign: 'left' }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                <strong>{t('profile.joinDate')}:</strong> {safeFormatDate(user?.joinDate)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>{t('profile.lastLogin')}:</strong> {safeFormatDistanceToNow(user?.lastLogin)} ago
              </Typography>
            </Box>

            <Button
              variant={editMode ? 'outlined' : 'contained'}
              startIcon={editMode ? <CancelIcon /> : <EditIcon />}
              onClick={handleEditToggle}
              fullWidth
              sx={{ mt: 2 }}
            >
              {editMode ? t('common.cancel') : t('profile.editProfile')}
            </Button>
          </Paper>
        </Grid>

        {/* Main Content */}
        <Grid item xs={12} md={8}>
          <Grid container spacing={3}>
            {/* Personal Information */}
            <Grid item xs={12}>
              <Paper sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <PersonIcon sx={{ mr: 1 }} />
                  <Typography variant="h6">{t('profile.personalInfo')}</Typography>
                </Box>

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={t('common.firstName')}
                      value={profileData.firstName}
                      onChange={(e) => handleProfileChange('firstName', e.target.value)}
                      disabled={!editMode}
                      error={!!errors.firstName}
                      helperText={errors.firstName}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={t('common.lastName')}
                      value={profileData.lastName}
                      onChange={(e) => handleProfileChange('lastName', e.target.value)}
                      disabled={!editMode}
                      error={!!errors.lastName}
                      helperText={errors.lastName}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={t('common.email')}
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleProfileChange('email', e.target.value)}
                      disabled={!editMode}
                      error={!!errors.email}
                      helperText={errors.email}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={t('profile.phone')}
                      value={profileData.phone}
                      onChange={(e) => handleProfileChange('phone', e.target.value)}
                      disabled={!editMode}
                      error={!!errors.phone}
                      helperText={errors.phone}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t('profile.location')}
                      value={profileData.location}
                      onChange={(e) => handleProfileChange('location', e.target.value)}
                      disabled={!editMode}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t('profile.bio')}
                      multiline
                      rows={3}
                      placeholder={t('profile.bioPlaceholder')}
                      value={profileData.bio}
                      onChange={(e) => handleProfileChange('bio', e.target.value)}
                      disabled={!editMode}
                    />
                  </Grid>
                </Grid>

                {editMode && (
                  <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                    <Button
                      variant="contained"
                      startIcon={<SaveIcon />}
                      onClick={handleSaveProfile}
                    >
                      {t('profile.saveChanges')}
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={handleDiscardChanges}
                    >
                      {t('profile.discardChanges')}
                    </Button>
                  </Box>
                )}
              </Paper>
            </Grid>

            {/* Change Password */}
            <Grid item xs={12}>
              <Paper sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <SecurityIcon sx={{ mr: 1 }} />
                  <Typography variant="h6">{t('profile.changePassword')}</Typography>
                </Box>

                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={t('profile.currentPassword')}
                      type={showPassword.current ? 'text' : 'password'}
                      value={passwordData.current}
                      onChange={(e) => handlePasswordChange('current', e.target.value)}
                      error={!!errors.password_current}
                      helperText={errors.password_current}
                      InputProps={{
                        endAdornment: (
                          <IconButton
                            onClick={() => setShowPassword(prev => ({ ...prev, current: !prev.current }))}
                            edge="end"
                          >
                            {showPassword.current ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        ),
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={t('profile.newPassword')}
                      type={showPassword.new ? 'text' : 'password'}
                      value={passwordData.new}
                      onChange={(e) => handlePasswordChange('new', e.target.value)}
                      error={!!errors.password_new}
                      helperText={errors.password_new}
                      InputProps={{
                        endAdornment: (
                          <IconButton
                            onClick={() => setShowPassword(prev => ({ ...prev, new: !prev.new }))}
                            edge="end"
                          >
                            {showPassword.new ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        ),
                      }}
                    />
                    <PasswordStrengthIndicator password={passwordData.new} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={t('profile.confirmNewPassword')}
                      type={showPassword.confirm ? 'text' : 'password'}
                      value={passwordData.confirm}
                      onChange={(e) => handlePasswordChange('confirm', e.target.value)}
                      error={!!errors.password_confirm}
                      helperText={errors.password_confirm}
                      InputProps={{
                        endAdornment: (
                          <IconButton
                            onClick={() => setShowPassword(prev => ({ ...prev, confirm: !prev.confirm }))}
                            edge="end"
                          >
                            {showPassword.confirm ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        ),
                      }}
                    />
                  </Grid>
                </Grid>

                <Button
                  variant="contained"
                  startIcon={<SaveIcon />}
                  onClick={handleSavePassword}
                  sx={{ mt: 2 }}
                  disabled={!passwordData.current && !passwordData.new && !passwordData.confirm}
                >
                  {t('profile.changePassword')}
                </Button>
              </Paper>
            </Grid>

            {/* Preferences */}
            <Grid item xs={12}>
              <Paper sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <SettingsIcon sx={{ mr: 1 }} />
                  <Typography variant="h6">{t('profile.preferences')}</Typography>
                </Box>

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>{t('profile.theme')}</InputLabel>
                      <Select
                        value={preferences.theme}
                        label={t('profile.theme')}
                        onChange={(e) => handlePreferenceChange('theme', e.target.value)}
                      >
                        <MenuItem value="light">{t('settings.lightMode')}</MenuItem>
                        <MenuItem value="dark">{t('settings.darkMode')}</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>{t('profile.language')}</InputLabel>
                      <Select
                        value={preferences.language}
                        label={t('profile.language')}
                        onChange={(e) => handlePreferenceChange('language', e.target.value)}
                      >
                        <MenuItem value="en">{t('settings.english')}</MenuItem>
                        <MenuItem value="fa">{t('settings.persian')}</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>

                <Divider sx={{ my: 3 }} />

                <Typography variant="subtitle2" gutterBottom>
                  {t('profile.notifications')}
                </Typography>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={preferences.emailNotifications}
                        onChange={(e) => handlePreferenceChange('emailNotifications', e.target.checked)}
                      />
                    }
                    label={t('profile.emailNotifications')}
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={preferences.pushNotifications}
                        onChange={(e) => handlePreferenceChange('pushNotifications', e.target.checked)}
                      />
                    }
                    label={t('profile.pushNotifications')}
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={preferences.smsNotifications}
                        onChange={(e) => handlePreferenceChange('smsNotifications', e.target.checked)}
                      />
                    }
                    label={t('profile.smsNotifications')}
                  />
                </Box>

                <Button
                  variant="contained"
                  startIcon={<SaveIcon />}
                  onClick={handleSavePreferences}
                  sx={{ mt: 2 }}
                >
                  {t('profile.saveChanges')}
                </Button>
              </Paper>
            </Grid>

            {/* Recent Activity */}
            <Grid item xs={12}>
              <Paper sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <HistoryIcon sx={{ mr: 1 }} />
                  <Typography variant="h6">{t('profile.recentActivity')}</Typography>
                </Box>

                {user?.recentActivity?.length > 0 ? (
                  <List>
                    {user.recentActivity.map((activity, index) => (
                      <ListItem key={activity.id} divider={index < user.recentActivity.length - 1}>
                        <ListItemIcon>
                          {getActivityIcon(activity.type)}
                        </ListItemIcon>
                        <ListItemText
                          primary={activity.action}
                          secondary={safeFormatDistanceToNow(activity.timestamp) + ' ago'}
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 3 }}>
                    {t('profile.noRecentActivity')}
                  </Typography>
                )}
              </Paper>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* Confirmation Dialog */}
      <Dialog open={confirmDialog} onClose={() => setConfirmDialog(false)}>
        <DialogTitle>{t('profile.discardChanges')}</DialogTitle>
        <DialogContent>
          <Typography>{t('profile.unsavedChanges')}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialog(false)}>{t('common.cancel')}</Button>
          <Button onClick={handleDiscardChanges} color="error" variant="contained">
            {t('profile.discardChanges')}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
      >
        <Alert
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Profile;
