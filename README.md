# SRP Tracker - DRDO Offline System

## Overview
**SRP Tracker** is an offline system designed for DRDO personnel to efficiently track and manage SRP data. The system allows users to create customizable forms, manage submissions, and export data in Excel and other formats. Built using **Next.js**, the application offers a responsive and user-friendly interface while being fully functional offline.

---

## Features
- **Form Creation:** Users can create dynamic forms for SRP data collection.
- **Offline Functionality:** Works without an active internet connection.
- **Export Options:** Export form submissions to:
  - Excel (`.xlsx`)
  - CSV (`.csv`)
  - Other common formats
- **Data Management:** View, edit, and delete form submissions.
- **Responsive Design:** Fully functional on desktop, tablet, and mobile devices.

---

## Tech Stack
- **Frontend:** Next.js, React
- **State Management:** React Hooks / Context API
- **UI Components:** Tailwind CSS, Lucide Icons
- **Data Handling:** Local storage for offline functionality
- **Export Libraries:** `xlsx` or `sheetjs` for Excel exports

---

## Installation

### Prerequisites
- Node.js >= 18.x
- npm >= 9.x or yarn >= 1.x

### Steps
1. Clone the repository:
```bash
git clone https://github.com/your-username/srp-tracker.git
cd srp-tracker
Install dependencies:

bash
Copy code
npm install
# or
yarn install
Start the development server:

bash
Copy code
npm run dev
# or
yarn dev
Open http://localhost:3000 in your browser.

Usage
Navigate to the Form Creation page.

Add fields according to the SRP data requirements.

Save the form to use offline.

Fill out the form entries.

Export the submissions in Excel, CSV, or other supported formats.

Manage submissions with edit or delete options.

Folder Structure
csharp
Copy code
srp-tracker/
│
├── src/
│   ├── components/       # Reusable React components
│   ├── pages/            # Next.js pages
│   ├── utils/            # Utility functions
│   ├── styles/           # Tailwind or CSS files
│   └── data/             # Local storage or offline data handling
│
├── public/               # Static assets
├── package.json          # Project metadata & dependencies
└── README.md             # Project documentation
Export Functionality
Uses SheetJS (xlsx) to generate Excel and CSV files.

Offline export supported without internet connectivity.

Customizable export headers according to form structure.

Contributing
Fork the repository.

Create a feature branch:

bash
Copy code
git checkout -b feature/your-feature
Commit your changes:

bash
Copy code
git commit -m "Add your message"
Push to the branch:

bash
Copy code
git push origin feature/your-feature
Create a Pull Request.

License
This project is for internal DRDO use. Unauthorized distribution is prohibited.

