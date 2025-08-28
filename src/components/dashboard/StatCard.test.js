import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { createTheme } from '@mui/material/styles';
import StatCard from './StatCard';
import { AttachMoney } from '@mui/icons-material';

const theme = createTheme();

const defaultProps = {
  title: 'Total Revenue',
  value: 789000,
  icon: <AttachMoney />,
  color: 'success',
  trend: 'up',
  trendValue: 8.7,
  formatValue: (val) => `$${val.toLocaleString()}`,
};

const renderWithTheme = (component) => {
  return render(
    <ThemeProvider theme={theme}>
      {component}
    </ThemeProvider>
  );
};

describe('StatCard', () => {
  it('renders with correct title and value', () => {
    renderWithTheme(<StatCard {...defaultProps} />);
    
    expect(screen.getByText('Total Revenue')).toBeInTheDocument();
    expect(screen.getByText('$789,000')).toBeInTheDocument();
  });

  it('displays trend information when provided', () => {
    renderWithTheme(<StatCard {...defaultProps} />);
    
    expect(screen.getByText('+8.7%')).toBeInTheDocument();
  });

  it('renders without trend when not provided', () => {
    const propsWithoutTrend = { ...defaultProps };
    delete propsWithoutTrend.trend;
    delete propsWithoutTrend.trendValue;
    
    renderWithTheme(<StatCard {...propsWithoutTrend} />);
    
    expect(screen.queryByText(/\+8\.7%/)).not.toBeInTheDocument();
  });

  it('applies custom format function to value', () => {
    const customFormat = (val) => `Custom: ${val}`;
    renderWithTheme(<StatCard {...defaultProps} formatValue={customFormat} />);
    
    expect(screen.getByText('Custom: 789000')).toBeInTheDocument();
  });

  it('renders with different colors', () => {
    const { rerender } = renderWithTheme(<StatCard {...defaultProps} color="primary" />);
    
    // Test different color
    rerender(<StatCard {...defaultProps} color="error" />);
    
    // Component should still render
    expect(screen.getByText('Total Revenue')).toBeInTheDocument();
  });
}); 