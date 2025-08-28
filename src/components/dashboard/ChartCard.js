import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Box,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  MoreVert,
  Refresh,
  Fullscreen,
} from '@mui/icons-material';

const ChartCard = ({
  title,
  subtitle,
  children,
  height = 400,
  onRefresh,
  onFullscreen,
  actions,
  loading = false,
}) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 3,
        },
      }}
    >
      <CardHeader
        title={
          <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
            {title}
          </Typography>
        }
        subheader={
          subtitle && (
            <Typography variant="body2" color="text.secondary">
              {subtitle}
            </Typography>
          )
        }
        action={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {onRefresh && (
              <Tooltip title="Refresh">
                <IconButton
                  size="small"
                  onClick={onRefresh}
                  disabled={loading}
                >
                  <Refresh />
                </IconButton>
              </Tooltip>
            )}
            {onFullscreen && (
              <Tooltip title="Fullscreen">
                <IconButton size="small" onClick={onFullscreen}>
                  <Fullscreen />
                </IconButton>
              </Tooltip>
            )}
            {actions}
            <IconButton size="small">
              <MoreVert />
            </IconButton>
          </Box>
        }
        sx={{
          pb: 1,
          '& .MuiCardHeader-action': {
            margin: 0,
          },
        }}
      />
      <CardContent
        sx={{
          flexGrow: 1,
          p: 2,
          pt: 0,
          height: height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {loading ? (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Loading...
            </Typography>
          </Box>
        ) : (
          <Box sx={{ width: '100%', height: '100%' }}>
            {children}
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default ChartCard; 