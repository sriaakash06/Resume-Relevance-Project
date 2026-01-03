# Resume Relevance System

A powerful React-based application designed to streamline the recruitment process by automatically evaluating and scoring candidate resumes against job requirements. Built for Innomatics Research Labs, this system helps recruiters quickly identify the best candidates through intelligent analysis and data visualization.

## 🚀 Features

- **Smart Resume Parsing & Upload**: Support for PDF and DOCX formats with drag-and-drop functionality.
- **Job Requirement Management**: Create detailed job listings with specific "Must-have" and "Good-to-have" skills.
- **Automated Scoring System**:
  - Calculates overall match scores based on skills, experience, education, and projects.
  - Categorizes candidates into High, Medium, and Low fit verdicts.
- **Interactive Dashboard**:
  - Real-time statistics (Total Candidates, Active Jobs, Average Scores).
  - Advanced filtering and sorting (by Score, Name, Date, Fit Level).
  - Visual breakdown of matching vs. missing skills.
- **Deep Analytics**:
  - Fit level distribution charts.
  - Score distribution histograms.
  - Geographic breakdown of applications.
  - Identification of common missing skills across candidates.

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Linting**: ESLint

## 📦 Installation

1.  **Clone the repository** (if applicable) or navigate to the project directory:

    ```bash
    cd project
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    ```

3.  **Start the development server**:

    ```bash
    npm run dev
    ```

4.  **Build for production**:
    ```bash
    npm run build
    ```

## 🖥️ Usage

1.  **Upload & Process**: Navigate to the "Upload & Process" tab to add new resumes and create job descriptions.
2.  **Dashboard**: View the list of analyzed candidates. Use filters to narrow down results by Job Title or Fit Level.
3.  **Job Management**: Review and manage active job listings.
4.  **Analytics**: Gain insights into the overall quality of the candidate pool and system performance.

## 📂 Project Structure

```
src/
├── components/        # UI Components
│   ├── AnalyticsSection.tsx
│   ├── Dashboard.tsx
│   ├── Layout.tsx
│   └── UploadSection.tsx
├── hooks/             # Custom React Hooks
│   └── useResumeSystem.ts  # Core logic and mock data generation
├── types/             # TypeScript Type Definitions
│   └── index.ts
├── App.tsx            # Main Application Component
└── main.tsx           # Entry Point
```

## 🤝 Contributing

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request
