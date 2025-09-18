# Cybersecurity HR Analytics Dashboard

A specialized dashboard for cybersecurity analysts to extract and analyze employee data from HR logs with a focus on security risk assessment.

## Overview

This dashboard provides a comprehensive view of employee data with security-relevant metrics, particularly highlighting termination friction levels. It enables security analysts to identify potential security risks by visualizing patterns in employment status changes and termination friction.

## Features

- **Interactive Filtering**: Filter employee data by department, employment status, and termination friction level
- **Search Functionality**: Quickly find specific employees by name, ID, title, or department
- **Visual Analytics**: Charts displaying termination friction distribution and department risk assessment
- **Detailed Employee Profiles**: View comprehensive employee information including security risk assessment
- **Responsive Design**: Works on desktop and mobile devices

## Data Fields

The dashboard includes the following HR data fields:

- Individual ID
- First Name
- Last Name
- Middle Name
- Title
- Employment Type
- Employment Subtype
- Employment Status
- Manager ID
- Department Name
- Start Date
- Active Status
- Termination Friction Level (A-E)

## Security Features

- **Termination Friction Analysis**: Categorizes employee terminations by friction level (A-E)
- **Department Risk Assessment**: Visualizes security risk scores across departments
- **Individual Risk Indicators**: Provides access risk and data handling risk metrics for each employee
- **Security Reports**: Generate security reports for individual employees

## Usage

1. **Filtering Data**: Use the filter controls at the top of the dashboard to narrow down employee records
2. **Searching**: Enter search terms in the search bar to find specific employees
3. **Viewing Details**: Click the eye icon on any employee record to view detailed information
4. **Generating Reports**: Use the report button to create security reports for specific employees

## Implementation Notes

This dashboard is implemented as a client-side web application using:

- HTML5 for structure
- CSS3 for styling and responsive design
- JavaScript for interactivity and data visualization
- Chart.js for data visualization components

## Getting Started

To run the dashboard locally:

1. Clone or download this repository
2. Open the project folder
3. Open `index.html` in a web browser

Alternatively, you can use a local development server:

```bash
# Using Python
python -m http.server

# Using Node.js (with http-server installed)
npx http-server
```

## Future Enhancements

- Backend integration for real HR data
- User authentication and role-based access control
- Advanced analytics for predictive risk assessment
- Automated alerting for high-risk terminations
- Integration with identity management systems