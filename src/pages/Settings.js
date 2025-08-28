import React, { useState } from 'react';
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  CardHeader,
  Switch,
  FormControlLabel,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  useTheme,
} from '@mui/material';
import {
  Notifications,
  Security,
  Palette,
  Language,
  Storage,
  Backup,
  PrivacyTip,
  Save,
  Refresh,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useTheme as useAppTheme } from '../contexts/ThemeContext';

const Settings = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { direction, setDirection, setLanguage } = useAppTheme();
  
  // State for settings
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: false,
    marketing: false,
  });
  
  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    dataSharing: false,
    analytics: true,
  });
  
  const [appearance, setAppearance] = useState({
    theme: 'light',
    compactMode: false,
    animations: true,
  });
  
  const [language, setLanguageState] = useState('en');

  const handleNotificationChange = (key) => (event) => {
    setNotifications(prev => ({
      ...prev,
      [key]: event.target.checked
    }));
  };

  const handlePrivacyChange = (key) => (event) => {
    setPrivacy(prev => ({
      ...prev,
      [key]: event.target.value || event.target.checked
    }));
  };

  const handleAppearanceChange = (key) => (event) => {
    setAppearance(prev => ({
      ...prev,
      [key]: event.target.value || event.target.checked
    }));
  };

  const handleLanguageChange = (event) => {
    const newLang = event.target.value;
    setLanguageState(newLang);
    setLanguage(newLang);
  };

  const handleSaveSettings = () => {
    console.log('Saving settings:', {
      notifications,
      privacy,
      appearance,
      language
    });
  };

  const handleResetSettings = () => {
    console.log('Resetting settings to defaults');
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Settings
        </Typography>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          Manage your application preferences and account settings
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Notifications Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader
              title="Notifications"
              subheader="Configure how you receive notifications"
              avatar={<Notifications color="primary" />}
            />
            <CardContent>
              <List>
                <ListItem>
                  <ListItemText
                    primary="Email Notifications"
                    secondary="Receive notifications via email"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={notifications.email}
                      onChange={handleNotificationChange('email')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="Push Notifications"
                    secondary="Receive push notifications in browser"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={notifications.push}
                      onChange={handleNotificationChange('push')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="SMS Notifications"
                    secondary="Receive notifications via SMS"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={notifications.sms}
                      onChange={handleNotificationChange('sms')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="Marketing Communications"
                    secondary="Receive marketing and promotional content"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={notifications.marketing}
                      onChange={handleNotificationChange('marketing')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Privacy Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader
              title="Privacy & Security"
              subheader="Manage your privacy preferences"
              avatar={<PrivacyTip color="primary" />}
            />
            <CardContent>
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Profile Visibility</InputLabel>
                <Select
                  value={privacy.profileVisibility}
                  label="Profile Visibility"
                  onChange={handlePrivacyChange('profileVisibility')}
                >
                  <MenuItem value="public">Public</MenuItem>
                  <MenuItem value="private">Private</MenuItem>
                  <MenuItem value="friends">Friends Only</MenuItem>
                </Select>
              </FormControl>
              
              <FormControlLabel
                control={
                  <Switch
                    checked={privacy.dataSharing}
                    onChange={handlePrivacyChange('dataSharing')}
                  />
                }
                label="Allow data sharing with third parties"
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={privacy.analytics}
                    onChange={handlePrivacyChange('analytics')}
                  />
                }
                label="Allow analytics and usage tracking"
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Appearance Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader
              title="Appearance"
              subheader="Customize the look and feel"
              avatar={<Palette color="primary" />}
            />
            <CardContent>
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Theme</InputLabel>
                <Select
                  value={appearance.theme}
                  label="Theme"
                  onChange={handleAppearanceChange('theme')}
                >
                  <MenuItem value="light">Light</MenuItem>
                  <MenuItem value="dark">Dark</MenuItem>
                  <MenuItem value="auto">Auto (System)</MenuItem>
                </Select>
              </FormControl>
              
              <FormControlLabel
                control={
                  <Switch
                    checked={appearance.compactMode}
                    onChange={handleAppearanceChange('compactMode')}
                  />
                }
                label="Compact Mode"
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={appearance.animations}
                    onChange={handleAppearanceChange('animations')}
                  />
                }
                label="Enable Animations"
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Language & Regional Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader
              title="Language & Regional"
              subheader="Set your preferred language and region"
              avatar={<Language color="primary" />}
            />
            <CardContent>
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Language</InputLabel>
                <Select
                  value={language}
                  label="Language"
                  onChange={handleLanguageChange}
                >
                  <MenuItem value="en">English</MenuItem>
                  <MenuItem value="fa">فارسی (Persian)</MenuItem>
                </Select>
              </FormControl>
              
              <FormControl fullWidth>
                <InputLabel>Text Direction</InputLabel>
                <Select
                  value={direction}
                  label="Text Direction"
                  onChange={(e) => setDirection(e.target.value)}
                >
                  <MenuItem value="ltr">Left to Right (LTR)</MenuItem>
                  <MenuItem value="rtl">Right to Left (RTL)</MenuItem>
                </Select>
              </FormControl>
            </CardContent>
          </Card>
        </Grid>

        {/* Data Management */}
        <Grid item xs={12}>
          <Card>
            <CardHeader
              title="Data Management"
              subheader="Manage your data and account"
              avatar={<Storage color="primary" />}
            />
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <Button
                    variant="outlined"
                    startIcon={<Backup />}
                    fullWidth
                    onClick={() => console.log('Export data')}
                  >
                    Export Data
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Button
                    variant="outlined"
                    startIcon={<Storage />}
                    fullWidth
                    onClick={() => console.log('Clear cache')}
                  >
                    Clear Cache
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Button
                    variant="outlined"
                    color="warning"
                    startIcon={<Refresh />}
                    onClick={handleResetSettings}
                    fullWidth
                  >
                    Reset to Defaults
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Button
                    variant="outlined"
                    color="error"
                    startIcon={<Security />}
                    fullWidth
                    onClick={() => console.log('Delete account')}
                  >
                    Delete Account
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Action Buttons */}
      <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
        <Button
          variant="outlined"
          onClick={handleResetSettings}
          startIcon={<Refresh />}
        >
          Reset
        </Button>
        <Button
          variant="contained"
          onClick={handleSaveSettings}
          startIcon={<Save />}
        >
          Save Settings
        </Button>
      </Box>

      {/* Success Message */}
      <Alert severity="info" sx={{ mt: 3 }}>
        <Typography variant="body2">
          <strong>Note:</strong> Some settings may require a page refresh to take effect.
        </Typography>
      </Alert>
    </Box>
  );
};

export default Settings;
