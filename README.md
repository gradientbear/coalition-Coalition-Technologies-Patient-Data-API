# Coalition Technologies Patient Dashboard

A responsive React application that displays Jessica Taylor's patient information using the Coalition Technologies Patient Data API.

## Features

- **Responsive Design**: Fully responsive layout that works on desktop and mobile devices
- **Patient Profile**: Displays Jessica Taylor's personal information and contact details
- **Vital Signs**: Shows current vital signs including blood pressure, heart rate, temperature, weight, height, and BMI
- **Blood Pressure Chart**: Interactive Chart.js visualization showing blood pressure trends over the years
- **Recent Activity**: Timeline of recent medical activities and their status
- **Modern UI**: Clean, professional design with gradient sidebar and card-based layout

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx          # Navigation sidebar
│   ├── Header.jsx           # Top header with search
│   ├── PatientProfile.jsx   # Patient information card
│   ├── VitalsCard.jsx       # Vital signs display
│   ├── BloodPressureChart.jsx # Chart.js blood pressure visualization
│   ├── RecentActivity.jsx   # Activity timeline
│   └── *.css               # Component-specific styles
├── App.jsx                  # Main application component
├── App.css                  # Global application styles
├── index.css                # Base styles and CSS reset
└── main.jsx                 # Application entry point
```

## Technologies Used

- **React 19.1.1**: Modern React with hooks
- **Vite**: Fast build tool and development server
- **Chart.js**: Interactive charts for blood pressure visualization
- **Axios**: HTTP client for API requests
- **CSS3**: Modern styling with Flexbox and Grid

## Getting Started

### Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

### Production Build

1. Create a production build:
   ```bash
   npm run build
   ```

2. The built files will be in the `dist/` folder
3. Open `dist/index.html` in your browser to view the production version

## API Integration

The application is designed to integrate with the Coalition Technologies Patient Data API. The current implementation uses mock data that matches the expected API structure. To connect to the real API:

1. Update the `API_BASE_URL` in `src/App.jsx`
2. Replace the mock data with actual API calls
3. Ensure the API response structure matches the expected format

## Responsive Design

The application is fully responsive and includes:

- **Desktop**: Full sidebar navigation with two-column layout
- **Tablet**: Collapsible sidebar with adjusted grid layout
- **Mobile**: Single-column layout with optimized spacing

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- Search functionality is disabled as per requirements
- Dropdown functionality for gear icon is not implemented
- Ellipses side navigation menu is not implemented
- All interactions are limited to what's shown in the design template

## Build Information

- **Build Tool**: Vite 7.1.7
- **Bundle Size**: ~354KB (gzipped: ~117KB)
- **CSS Size**: ~10KB (gzipped: ~2.6KB)