# Workout Tracker Mobile Application

## Overview

Workout Tracker is a cross-platform mobile application built with **Angular** and **Ionic** to help users manage and track their fitness journey. The application allows users to securely log in, browse workout programs, view detailed workout information, and monitor their progress over time through an intuitive and responsive user interface.

## Features

* **User Authentication**

  * Secure user login.
  * Session management for authenticated users.

* **Workout Program Listing**

  * Browse available workout programs.
  * Easy-to-use and responsive interface.

* **Workout Details**

  * View detailed information for each workout.
  * Display exercises, descriptions, and workout instructions.

* **Progress Tracking**

  * Track completed workouts.
  * Monitor fitness progress throughout the workout program.

* **Local Storage**

  * Uses **Ionic Storage** to persist user data locally.
  * Stores user preferences and progress for offline accessibility.

* **Navigation**

  * Smooth navigation between screens using Ionic's routing system.
  * Mobile-friendly user experience.

## Technologies Used

* Angular
* Ionic Framework
* TypeScript
* Ionic Storage
* HTML5
* SCSS
* Capacitor

## Project Structure

```text
src/
├── app/
│   ├── login/
│   ├── progress/
│   ├── services/
│   ├── sign-up/
│   ├── workout-detail/
│   └── app-routing.module.ts
├── assets/
├── environments/
└── theme/
```

### Folder Description

| Folder              | Description                                                                             |
| ------------------- | --------------------------------------------------------------------------------------- |
| **login/**          | Contains the login page and user authentication components.                             |
| **progress/**       | Displays and manages the user's workout progress.                                       |
| **services/**       | Contains reusable services for authentication, data management, and storage operations. |
| **sign-up/**        | Contains the user registration functionality.                                           |
| **workout-detail/** | Displays detailed information about selected workout programs and exercises.            |
| **assets/**         | Stores images, icons, and other static resources.                                       |
| **environments/**   | Contains environment-specific configuration files.                                      |
| **theme/**          | Holds global styling, variables, and application themes.                                |

```

## Installation

### Prerequisites

* Node.js
* npm
* Ionic CLI

Install the Ionic CLI if it is not already installed:

```bash
npm install -g @ionic/cli
```

### Clone the Repository

```bash
git clone <repository-url>
cd <project-folder>
```

### Install Dependencies

```bash
npm install
```

### Run the Application

```bash
ionic serve
```

The application will be available in your browser at:

```
http://localhost:8100
```

## Build for Mobile

### Android

```bash
ionic capacitor add android
ionic capacitor run android
```

### iOS (macOS only)

```bash
ionic capacitor add ios
ionic capacitor run ios
```

## Future Improvements

* Cloud synchronization
* Exercise history and analytics
* Push notifications for workout reminders
* Social features and workout sharing
* Dark mode support

## Author

Developed as an Angular Ionic mobile application demonstrating user authentication, local data storage, workout management, progress tracking, and responsive mobile UI development.
