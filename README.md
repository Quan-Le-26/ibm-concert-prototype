# IBM Concert for Z - Configuration Prototype

A functional prototype of the IBM Concert for Z Configuration interface, specifically the Expert Advice Customisation section.

## Features

- **Dark Theme UI**: Authentic IBM Carbon Design System inspired dark theme
- **Top Navigation Bar**: Application header with menu, title, and user controls
- **Sidebar Navigation**: Icon-based navigation with active state indicators
- **Tab Navigation**: Multiple configuration sections with active tab highlighting
- **Data Table**: Sortable table displaying KPI configurations with:
  - KPI name
  - Expert advice (high threshold)
  - Expert advice (low threshold)
  - Resource type
  - Source data
  - Update on
  - Updated by
- **Search Functionality**: Real-time filtering of table data
- **Pagination Controls**: Page size selection and page navigation
- **Responsive Design**: Adapts to different screen sizes

## File Structure

```
ibm-concert-prototype/
├── index.html      # Main HTML structure
├── styles.css      # Complete styling with CSS variables
├── script.js       # Interactive functionality
└── README.md       # This file
```

## How to Use

1. Open `index.html` in a modern web browser
2. The prototype will display the Configuration page with the Expert Advice Customisation tab active
3. Interact with the interface:
   - Click tabs to switch between sections (visual feedback only)
   - Use the search bar to filter table rows
   - Click sidebar icons to navigate (visual feedback only)
   - Use pagination controls to navigate pages
   - Hover over elements to see interactive states

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid, Flexbox, and CSS Variables
- **Vanilla JavaScript**: No frameworks, pure DOM manipulation

## Design System

The prototype follows IBM Carbon Design System principles:
- Color palette: Dark theme with proper contrast ratios
- Typography: IBM Plex Sans font family
- Spacing: 8px grid system
- Components: Buttons, tables, tabs, navigation elements

## Sample Data

The table is populated with 10 sample KPI entries including:
- ACTIVE_CI_CREATED
- ACTIVE_DBATS
- ALLOC_ARCH_LOG_RD
- ALLOC_ARCH_LOG_WR
- APPC_USERS_TOT
- ASYNCH_WRT_OPER
- ASYNC_REQ_COMP
- AUX_PRIV_NOBP_64
- AUX_PRIV_STG
- AUX_PRIV_STG_64

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Future Enhancements

- Backend integration for real data
- Sorting functionality for table columns
- Inline editing of KPI configurations
- Export functionality
- Advanced filtering options
- Modal dialogs for detailed views
- Form validation
- API integration

## Notes

This is a static prototype for demonstration purposes. All interactive elements provide visual feedback, but no data is persisted or sent to a backend.