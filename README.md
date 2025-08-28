# Sales & Financial Analytics Dashboard

A professional, modern, and fully responsive Sales & Financial Analytics Dashboard built with React and Material UI.

## 🚀 Features

### Core Features
- **Modern UI/UX**: Clean, attractive, and fully responsive design using Material UI
- **Authentication**: Complete login/signup flow with form validation and user roles
- **Dashboard Analytics**: Multi-metric summary cards with real-time data
- **Interactive Charts**: Line, bar, area, and pie charts showing KPIs and performance metrics
- **Data Tables**: Advanced sortable/filterable/searchable data tables
- **Navigation**: Responsive sidebar and top bar navigation
- **Theme Support**: Dark/Light mode with persistent user preferences
- **Multi-Language**: English and Persian/Farsi support with RTL compatibility
- **Profile Management**: User profile viewing and editing
- **Settings**: Language, theme, and notification preferences

### Technical Features
- **React 18**: Latest React with functional components and hooks
- **Material UI v5**: Latest version with comprehensive theming
- **React Query**: Efficient data fetching and caching
- **React Router**: Client-side routing
- **i18n**: Internationalization with react-i18next
- **Responsive Design**: Works perfectly on desktop and mobile
- **PWA Ready**: Progressive Web App support
- **Mock API**: Realistic data simulation with JSON Server

## 📊 Dashboard Analytics

### Key Metrics
- **Revenue Analytics**: Total revenue, growth trends, and projections
- **Sales Performance**: Monthly sales data with trend analysis
- **Customer Insights**: Customer growth, acquisition, and behavior
- **Product Performance**: Top products by revenue and sales
- **Financial Overview**: Revenue vs expenses, profit margins
- **Real-time Updates**: Auto-refreshing data every 30-60 seconds

### Chart Types
- **Line Charts**: Sales performance, customer growth trends
- **Bar Charts**: Top products, revenue breakdown
- **Area Charts**: Revenue vs expenses comparison
- **Pie Charts**: Payment methods, status distribution

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sales-financial-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Run Tests

```bash
npm test
```

## 🔐 Authentication

### Demo Credentials
- **Email**: `john.doe@example.com`
- **Password**: `password`

### User Roles
- **Admin**: Full access to all features
- **User**: Limited access to dashboard and reports

## 🌐 Internationalization

The application supports multiple languages:
- **English (en)**: Default language
- **Persian/Farsi (fa)**: Full RTL support

### Language Switching
- Use the language toggle in the header
- Language preference is persisted in localStorage
- Automatic RTL layout for Persian

## 🎨 Theming

### Theme Modes
- **Light Mode**: Clean, professional appearance
- **Dark Mode**: Easy on the eyes, modern look
- **System Mode**: Automatically follows system preference

### Theme Features
- Persistent theme preference
- Smooth transitions between themes
- Consistent color palette across components
- RTL support for Persian language

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Features
- Collapsible sidebar navigation
- Touch-friendly interface
- Optimized charts for mobile viewing
- PWA installation support

## 🗂️ Project Structure

```
src/
├── components/
│   ├── auth/           # Authentication components
│   ├── charts/         # Chart components
│   ├── dashboard/      # Dashboard components
│   └── layout/         # Layout components
├── contexts/           # React contexts
├── i18n/              # Internationalization
├── pages/             # Page components
├── services/          # API services
├── theme/             # Theme configuration
└── utils/             # Utility functions
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_ENVIRONMENT=development
```

### Customization
- **Colors**: Modify theme colors in `src/theme/theme.js`
- **Charts**: Customize chart colors and styles in chart components
- **Data**: Update mock data in `src/services/mockData.js`

## 📈 Data Sources

### Mock Data
The application uses realistic mock data including:
- Sales transactions
- Customer information
- Product performance
- Financial metrics
- Growth trends

### API Integration
Ready for real API integration:
- RESTful API endpoints
- Authentication tokens
- Error handling
- Loading states

## 🧪 Testing

### Test Coverage
- Unit tests for components
- Integration tests for authentication
- Chart component testing
- Responsive design testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

## 🚀 Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `build`
3. Deploy automatically on push to main branch

### Netlify Deployment
1. Connect your GitHub repository to Netlify
2. Configure build settings:
   - Build Command: `npm run build`
   - Publish Directory: `build`
3. Deploy automatically on push to main branch

## 📱 PWA Features

### Installation
- Add to home screen on mobile devices
- Offline functionality (with service worker)
- App-like experience

### PWA Configuration
- Manifest file for app metadata
- Service worker for caching
- Responsive icons

## 🔒 Security Features

### Authentication
- JWT token-based authentication
- Secure password validation
- Session management
- Protected routes

### Data Protection
- Input validation and sanitization
- XSS protection
- CSRF protection
- Secure API communication

## 🎯 Performance

### Optimization
- Code splitting with React.lazy()
- Memoized components
- Efficient re-renders
- Optimized bundle size
- Image optimization

### Monitoring
- Performance metrics tracking
- Error boundary implementation
- Loading state management
- User interaction analytics

## 🤝 Contributing

### Development Guidelines
1. Follow React best practices
2. Use functional components and hooks
3. Maintain consistent code style
4. Write comprehensive tests
5. Update documentation

### Code Style
- ESLint configuration
- Prettier formatting
- TypeScript support (optional)
- Component documentation

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Material UI for the component library
- Recharts for the chart components
- React Query for data fetching
- React Router for navigation
- i18next for internationalization

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples

---

**Built with ❤️ using React and Material UI** 