
# SilkMart

## Silkworm Order, Delivery, and Inventory Management System for Barangay Imelda, Villanueva, Misamis Oriental

**IT313 – Mobile Programming**  
**Final Mobile App Project**

University of Science and Technology of Southern Philippines  
Villanueva Campus  
BSIT 3D | School Year 2026–2027

---

## Table of Contents

- [Project Information](#project-information)
- [Project Description](#project-description)
- [Background and Problem Statement](#background-and-problem-statement)
- [Project Objectives](#project-objectives)
- [Core Functionalities](#core-functionalities)
- [User Roles and Features](#user-roles-and-features)
- [Target Users and Stakeholders](#target-users-and-stakeholders)
- [Scope and Limitations](#scope-and-limitations)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [State Management](#state-management)
- [Backend Integration](#backend-integration)
- [Device API Integration](#device-api-integration)
- [Form Validation and Error Handling](#form-validation-and-error-handling)
- [Data Privacy and Security](#data-privacy-and-security)
- [Installation and Setup](#installation-and-setup)
- [Application Screenshots](#application-screenshots)
- [Demo Accounts](#demo-accounts)
- [Testing and Quality Assurance](#testing-and-quality-assurance)
- [Performance Optimization](#performance-optimization)
- [Application Build](#application-build)
- [Android APK Download](#android-apk-download)
- [Development Decisions](#development-decisions)
- [Final Project Video Demonstration](#final-project-video-demonstration)
- [Functionality Log](#functionality-log)
- [Development Team](#development-team)
- [Team Roles and Assigned Responsibilities](#team-roles-and-assigned-responsibilities)
- [Team Collaboration](#team-collaboration)
- [Future Improvements](#future-improvements)
- [Final Project Submission Links](#final-project-submission-links)
- [Acknowledgment](#acknowledgment)

---

## Project Information

| Information | Details |
|---|---|
| Application Name | SilkMart |
| Project Title | Silkworm Order, Delivery, and Inventory Management System for Barangay Imelda, Villanueva, Misamis Oriental |
| Target Organization | Philippine Textile Research Institute (PTRI) |
| Course | IT313 – Mobile Programming |
| Section | BSIT 3D |
| Instructor | Jomar C. Llevado, MIT |
| Academic Year | 2026–2027 |
| Platform | Android Mobile Application |
| Project Leader | Sambalod, Jon Charles D. |

## Project Description

SilkMart is a mobile application designed to support the operational needs of the Philippine Textile Research Institute (PTRI) in Barangay Imelda, Villanueva, Misamis Oriental.

The application addresses difficulties in managing silkworm orders, coordinating delivery schedules, and maintaining inventory records through a centralized mobile platform.

SilkMart allows customers and farmers to browse available silkworms, submit orders, request preferred delivery dates, and monitor their order statuses.

Administrators and approved employees share a mobile administrative dashboard that allows them to manage customer orders, confirm delivery schedules, monitor inventory, manage product listings, and process employee registrations.

The application is developed using React Native, Expo, and TypeScript, with Firebase Authentication and Cloud Firestore providing authentication and centralized data management.

## Background and Problem Statement

The Philippine Textile Research Institute (PTRI) conducts activities related to silkworm distribution, cocoon monitoring, and silk production.

Customers from Bukidnon, Cagayan de Oro, Claveria, Gingoog, and other service areas require an accessible platform for placing silkworm orders and coordinating deliveries.

Based on the preliminary interviews conducted by the development team, the existing process involves:

- Collecting silkworm orders through Facebook Messenger group chats.
- Manually coordinating delivery schedules.
- Maintaining separate inventory records.

These processes make customer requests difficult to organize and monitor.

SilkMart addresses these concerns by integrating ordering, delivery scheduling, and inventory monitoring into a centralized mobile application.

## Project Objectives

### General Objective

To design and develop a Silkworm Order, Delivery, and Inventory Management System for Barangay Imelda, Villanueva, Misamis Oriental, that integrates online silkworm ordering, delivery scheduling, and centralized inventory monitoring through a React Native mobile application.

### Specific Objectives

1. Develop an online ordering module that allows customers to browse available silkworms, submit orders, and monitor order statuses.
2. Develop a delivery scheduling module that allows customers to request preferred delivery dates and authorized personnel to confirm and manage delivery schedules.
3. Develop a centralized inventory monitoring module that allows administrators and approved employees to manage silkworm stocks, cocoons, and silk-related products.

---

## Core Functionalities

### 1. Online Silkworm Ordering

- Browse available silkworm listings.
- View product information.
- Select order quantities.
- Manage items in the shopping bag.
- Submit silkworm orders.
- Monitor order progress and status.

### 2. Delivery Scheduling

- Request a preferred delivery date.
- Submit delivery information.
- Review customer delivery requests.
- Confirm and manage delivery schedules.
- Update delivery statuses.
- Notify customers regarding delivery progress.

**Note:** All preferred delivery dates are subject to confirmation by authorized PTRI personnel.

### 3. Centralized Inventory Monitoring

- Monitor available silkworm stocks.
- Manage cocoon inventory records.
- Monitor silk-related products.
- Update inventory quantities and information.
- Maintain centralized inventory records.

**Note:** Cocoons, textiles, fabrics, and threads are included for internal inventory monitoring only.

## User Roles and Features

### Customer / Farmer

#### Account Management

- Account registration.
- Email and password authentication.
- View and update profile information.
- Logout.

#### Shopping and Ordering

- Access the customer dashboard.
- Browse available silkworms.
- View product information.
- Manage the shopping bag.
- Submit silkworm orders.
- Request preferred delivery dates.

#### Order Monitoring and Communication

- View order history.
- Monitor order status.
- Receive notifications.
- Participate in order-related communication.

### Administrator

#### Account Management

- Secure account authentication.
- Access the administrative dashboard.
- Manage profile information.
- Logout.

#### Product and Inventory Management

- Manage silkworm product listings.
- Manage inventory records.

#### Order and Delivery Management

- Review customer orders.
- Confirm and update order statuses.
- Manage delivery schedules.
- Communicate with customers regarding orders.

#### Employee Management and Notifications

- Approve or reject employee applications.
- View notifications.

### Approved Employee / Staff

Approved employees share the same administrative dashboard and administrative permissions as administrators.

Their functionalities include:

- Access the administrative dashboard.
- Manage silkworm products.
- Monitor and update inventory.
- Process customer orders.
- Manage delivery schedules.
- Review employee applications.
- Approve or reject employee registrations.
- View notifications.
- Manage order-related communication.
- Manage profile information.
- Logout.

### Newly Registered Employee

- Register an employee account.
- Submit identification documents for verification.
- Wait for account approval.
- Access the administrative dashboard only after approval.

## Target Users and Stakeholders

| User Group | Description |
|---|---|
| Customers and Farmers | Individuals who browse and order silkworms from PTRI. |
| Administrators | Authorized PTRI personnel responsible for managing system operations. |
| Approved Employees | PTRI personnel with approved administrative access. |
| Newly Registered Employees | Personnel applying for employee account access. |
| Beneficiaries | PTRI, silkworm farmers, customers, and personnel within its service areas. |

## Scope and Limitations

### Scope

SilkMart covers the following:

- Android mobile application for customers, administrators, and approved employees.
- Online silkworm browsing and ordering.
- Preferred delivery date requests subject to confirmation.
- Centralized inventory monitoring for silkworms, cocoons, and silk-related products.
- Shared administrative dashboard.
- Employee registration and identification document verification.
- Employee account approval and rejection.
- Product management.
- Order status updates.
- Notifications.
- Profile management.
- Order-related communication.

### Limitations

- Ordering and delivery are limited to silkworms.
- Cocoons, textiles, fabrics, and threads are included for internal inventory monitoring only.
- Product pricing and delivery fees are not included.
- Cash on Delivery and online payment transactions are not included.
- Real-time GPS tracking is not included.
- Courier integrations and automated delivery routing are not included.
- Automated sensor-based cocoon measurements are not included.
- Real-time biological monitoring is not included.
- Inventory information is manually recorded and managed by authorized personnel.
- The application requires an internet connection.
- Preferred delivery dates are subject to confirmation by authorized PTRI personnel.

---

## Technology Stack

### Frontend Development

| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile application development |
| Expo | Mobile development framework |
| TypeScript | Type-safe application development |
| Expo Router | File-based screen navigation |
| React Native StyleSheet | User interface styling |
| React Hooks | Application state and reusable logic |

### Backend and Database

| Technology | Purpose |
|---|---|
| Firebase SDK | Backend service integration |
| Firebase Authentication | Email and password authentication |
| Cloud Firestore | Centralized database and data synchronization |

### Design and Device Integration

| Technology | Purpose |
|---|---|
| Figma | User interface and user experience design |
| Expo Image Picker | Device image and document selection |

### Development and Deployment Tools

| Technology | Purpose |
|---|---|
| Visual Studio Code | Source code development |
| Git | Source code version control |
| GitHub | Repository management and collaboration |
| Expo Go | Mobile development and testing |
| EAS Build | Android APK generation |

## System Architecture

SilkMart uses a shared Firebase backend for customer and administrative mobile interfaces.

Firebase Authentication manages account authentication, while Cloud Firestore stores orders, delivery schedules, inventory records, employee registrations, and other system information.

```mermaid
flowchart TD
    A[SilkMart Mobile Application] --> B[Firebase Authentication]

    B --> C[Customer Interface]
    B --> D[Administrator and Approved Employee Interface]
    B --> E[Pending Employee Account]

    C --> F[Silkworm Ordering]
    C --> G[Delivery Date Requests]
    C --> H[Order Status and Notifications]
    C --> I[Profile Management]

    D --> J[Product Management]
    D --> K[Inventory Management]
    D --> L[Customer Order Management]
    D --> M[Delivery Management]
    D --> N[Employee Approval]

    F --> O[Firebase SDK]
    G --> O
    H --> O
    I --> O
    J --> O
    K --> O
    L --> O
    M --> O
    N --> O
    E --> O

    O --> P[Cloud Firestore]
```

## Project Structure

The application organizes screens, reusable components, hooks, configuration, and backend-related logic into separate directories.

```text
SILKMART-mobile-prog/
├── assets/
│   └── images/
├── scripts/
├── src/
│   ├── app/
│   │   ├── adm-staff/
│   │   ├── customer/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── components/
│   ├── constants/
│   ├── firebase/
│   ├── hooks/
│   └── lib/
├── screenshots/
├── app.json
├── eas.json
├── package.json
├── tsconfig.json
├── DECISIONS.md
└── README.md
```

The screenshots and development decision documentation are part of the final project documentation requirements.

## State Management

SilkMart uses React hooks and reusable application logic to manage application state and user interactions.

State management supports the coordination of:

- Customer orders.
- Shopping bag information.
- Inventory records.
- Notifications.
- Delivery information.

Firebase provides centralized backend data storage and synchronization between supported customer and administrative operations.

## Backend Integration

SilkMart connects to Firebase through the Firebase SDK.

### Firebase Authentication

Firebase Authentication supports:

- Customer registration.
- Employee registration.
- Email and password authentication.
- User account management.
- Authentication for administrative access.

### Cloud Firestore

Cloud Firestore provides centralized storage for:

- User account information.
- Silkworm product listings.
- Customer orders.
- Delivery schedules.
- Inventory records.
- Employee applications.
- Notification records.
- Order-related communication.

The customer and administrative interfaces connect to the same backend to support centralized data management.

## Device API Integration

SilkMart uses device image selection for supported application operations.

These include:

- Employee identification document selection.
- Product image selection.

The application uses Expo Image Picker to access supported device media.

The final project demonstration includes device functionality and permission handling, including allowed and denied access where applicable.

## Form Validation and Error Handling

The application is designed to validate user inputs and handle invalid operations.

Relevant validation and error-handling scenarios include:

### Authentication and Registration

- Required registration information.
- Invalid email addresses.
- Incorrect login credentials.
- Missing employee verification information.

### Order Validation

- Incomplete order information.
- Invalid order quantities.

### Application States and Device Permissions

- Network connection errors.
- Empty data records.
- Loading states.
- Device permission handling.

## Data Privacy and Security

SilkMart handles necessary user information, including names, email addresses, contact numbers, delivery addresses, order information, and employee identification documents.

The system is designed with the following security considerations:

- Firebase Authentication for user account access.
- Role-based access to customer and administrative functionalities.
- Employee verification and approval before administrative access.
- Cloud Firestore Security Rules to restrict unauthorized access.
- Customer access limited to their own protected records.
- Protection of private account credentials and sensitive information.

The project aims to follow the principles of the Data Privacy Act of 2012 (Republic Act No. 10173).

---

## Installation and Setup

### Prerequisites

Before running the project, make sure the following are available:

- Node.js compatible with the project's Expo SDK.
- npm.
- Git.
- Visual Studio Code.
- Expo Go or a compatible development build.
- Android smartphone or emulator.
- Firebase project configuration.
- Internet connection.

### Step 1: Obtain the Source Code

Clone the GitHub repository:

```bash
git clone https://github.com/angeljunebayarcal-pixel/SILKMART-mobile-prog.git
```

Alternatively, download the project as a ZIP file and extract its contents.

Open the project folder using Visual Studio Code.

### Step 2: Install Dependencies

Open the terminal inside the application directory and run:

```bash
npm install
```

### Step 3: Configure Firebase

Configure the application to connect to the appropriate Firebase project.

The Firebase configuration is located in:

```text
src/firebase/config.ts
```

Enable the required Firebase services:

- Firebase Authentication.
- Email and password authentication.
- Cloud Firestore.

Configure appropriate Firestore Security Rules to restrict unauthorized access.

**Security Reminder:** Do not publish private credentials, service account keys, passwords, or access tokens in the repository.

### Step 4: Start the Application

Run the following command:

```bash
npx expo start
```

Scan the QR code using a compatible Expo Go application or launch the application using an Android emulator or development build.

To restart the development server and clear its cache:

```bash
npx expo start --clear
```

### Step 5: Run on Android

```bash
npm run android
```

## Application Screenshots

### Authentication and Welcome Screens

| Welcome Page | Login | Registration |
|---|---|---|
| ![Welcome](screenshots/welcome.png) | ![Login](screenshots/login.png) | ![Registration](screenshots/register.png) |

### Customer / Farmer Interface

| Customer Dashboard | Shopping Bag | Orders |
|---|---|---|
| ![Customer Dashboard](screenshots/customer-dashboard.png) | ![Shopping Bag](screenshots/cart.png) | ![Orders](screenshots/customer-orders.png) |

| Notifications | Customer Profile |
|---|---|
| ![Notifications](screenshots/customer-notifications.png) | ![Profile](screenshots/customer-profile.png) |

### Administrator and Staff Interface

| Administrative Dashboard | Product Management | Inventory Management |
|---|---|---|
| ![Dashboard](screenshots/admin-dashboard.png) | ![Products](screenshots/products.png) | ![Inventory](screenshots/inventory.png) |

| Customer Orders | Delivery Management | Staff Approval |
|---|---|---|
| ![Customer Orders](screenshots/admin-orders.png) | ![Delivery](screenshots/delivery.png) | ![Staff Approval](screenshots/staff-approval.png) |

| Notifications | Administrator and Staff Profile |
|---|---|
| ![Notifications](screenshots/admin-notifications.png) | ![Profile](screenshots/admin-profile.png) |

## Demo Accounts

The application supports customer, administrator, and approved employee accounts.

| User Role | Demo Account |
|---|---|
| Customer | Provided separately to the instructor |
| Administrator | Provided separately to the instructor |
| Approved Employee | Provided separately to the instructor |
| Pending Employee | Created during the registration demonstration |

Private account credentials are not published in the public repository.

---

## Testing and Quality Assurance

The following test scenarios are used as a guide for evaluating application functionality.

### Authentication Testing

| Test Case | Expected Result |
|---|---|
| Valid customer registration | Customer account is created successfully. |
| Invalid registration | Validation message is displayed. |
| Valid login | User accesses the appropriate dashboard. |
| Invalid login | Authentication error is displayed. |

### Customer Functionality Testing

| Test Case | Expected Result |
|---|---|
| Product browsing | Available silkworm listings are displayed. |
| Shopping bag management | Selected products and quantities are updated. |
| Order submission | Customer order is recorded. |
| Preferred delivery date | Customer delivery request is recorded. |

### Administrative Functionality Testing

| Test Case | Expected Result |
|---|---|
| Order confirmation | Customer order status is updated. |
| Delivery management | Delivery information is updated. |
| Inventory management | Inventory records reflect authorized changes. |

### Employee Management Testing

| Test Case | Expected Result |
|---|---|
| Employee registration | Employee application is submitted for approval. |
| Employee approval | Approved employee gains administrative access. |
| Employee rejection | Rejected employee cannot access administrative functions. |

### System and Device Testing

| Test Case | Expected Result |
|---|---|
| Notifications | Relevant system updates are displayed. |
| Image selection | Supported image selection works correctly. |
| Network error | Application handles connection failure appropriately. |
| Data persistence | Saved backend information remains available. |
| APK installation | Application installs and launches successfully. |

### TypeScript Type Checking

Run the following command to check TypeScript errors:

```bash
npx tsc --noEmit
```

### Code Linting

Run the following command to check code quality:

```bash
npm run lint
```

### Automated Testing

Automated test coverage should include:

- Utility functions.
- Reusable components.
- Important application workflows.

Actual automated test results and execution evidence must be recorded after the test suite has been executed.

### Testing Documentation

Testing documentation should include:

- Test case description.
- Expected result.
- Actual result.
- Test status.
- Identified issues.
- Supporting evidence, when available.

The test cases listed above describe expected behavior and do not represent verified passing results.

## Performance Optimization

Performance considerations for SilkMart include:

- Efficient rendering of product and inventory lists.
- Reusable interface components.
- Organized screen and application logic.
- Efficient management of backend data.
- Reduction of unnecessary interface updates.

Before-and-after performance measurements should be documented using actual application testing results.

## Application Build

The application uses Expo Application Services to generate an installable Android APK.

### EAS Authentication

To authenticate with EAS:

```bash
npx eas-cli login
```

### Android Preview Build

To generate a preview Android build:

```bash
npx eas-cli build --platform android --profile preview
```

The generated APK can be installed and tested on a compatible Android device.

## Android APK Download

SilkMart is packaged as an Android application using Expo Application Services (EAS Build).

| Information | Details |
|---|---|
| Application Name | SilkMart |
| Platform | Android |
| Build Service | Expo EAS Build |
| Build Format | APK |

### Download Application

[Download SilkMart Android APK](https://expo.dev/accounts/aj_bayarcal20/projects/mobile/builds/7a9dbd87-a521-4abd-8a42-183af77ccdd0)

### APK Installation Instructions

1. Open the provided EAS Build link.
2. Download the Android APK file.
3. Allow installation from the appropriate source if requested.
4. Install the application on an Android device.
5. Open SilkMart.
6. Register or sign in using an authorized account.
7. Access the functionalities available to your assigned role.

---

## Development Decisions

| Development Decision | Reason |
|---|---|
| React Native and Expo | Supports efficient mobile application development. |
| TypeScript | Provides type safety and maintainable application logic. |
| Expo Router | Organizes application screens through file-based navigation. |
| Firebase Authentication | Provides email and password authentication. |
| Cloud Firestore | Provides centralized data storage and synchronization. |
| Shared administrative dashboard | Allows administrators and approved employees to manage the same system operations. |
| Employee approval workflow | Restricts administrative access to approved personnel. |
| Preferred delivery date confirmation | Allows authorized personnel to coordinate delivery schedules. |
| EAS Build | Produces an installable Android application. |
| Figma | Supports organized user interface and user experience design. |

Additional technical decisions and trade-offs are intended to be documented in `DECISIONS.md` as part of the final project documentation.

## Final Project Video Demonstration

**Video Title:**

IT313_FinalProject_TeamName_SilkMart

**Google Drive Video Link:**

[Watch the SilkMart Final Project Demonstration](https://drive.google.com/file/d/15ExMcv_2lxSa4cP281dGbcE-kQz6HXDi/view?usp=sharing)

**YouTube Video Link:** To be added.

The final project demonstration covers:

- Application overview.
- Customer functionalities.
- Administrator and employee functionalities.
- Backend integration.
- Device features.
- Application architecture.
- Testing.
- Performance optimization.
- GitHub repository.
- Packaged Android build.

## Functionality Log

The following functionality log identifies the features to be documented from the final project video.

### Project Introduction and Authentication

| Functionality | Shown at (MM:SS) | Presented by |
|---|---|---|
| Project introduction | TBD | TBD |
| Introduction of team members | TBD | TBD |
| Application icon and splash screen | TBD | TBD |
| Welcome screen | TBD | TBD |
| Customer registration | TBD | TBD |
| Login and form validation | TBD | TBD |

### Customer Functionality

| Functionality | Shown at (MM:SS) | Presented by |
|---|---|---|
| Customer dashboard | TBD | TBD |
| Silkworm browsing | TBD | TBD |
| Product information | TBD | TBD |
| Shopping bag management | TBD | TBD |
| Online silkworm ordering | TBD | TBD |
| Preferred delivery date selection | TBD | TBD |
| Customer order history | TBD | TBD |
| Order status monitoring | TBD | TBD |
| Customer notifications | TBD | TBD |
| Order-related communication | TBD | TBD |
| Customer profile management | TBD | TBD |
| Customer logout | TBD | TBD |

### Administrator and Staff Functionality

| Functionality | Shown at (MM:SS) | Presented by |
|---|---|---|
| Administrator login | TBD | TBD |
| Administrative dashboard | TBD | TBD |
| Product management | TBD | TBD |
| Silkworm inventory management | TBD | TBD |
| Cocoon inventory management | TBD | TBD |
| Silk-related product inventory | TBD | TBD |
| Customer order management | TBD | TBD |
| Order confirmation | TBD | TBD |
| Delivery scheduling and confirmation | TBD | TBD |
| Delivery status updates | TBD | TBD |
| Employee registration | TBD | TBD |
| Employee identification document selection | TBD | TBD |
| Employee approval and rejection | TBD | TBD |
| Approved employee dashboard | TBD | TBD |
| Administrator and staff notifications | TBD | TBD |
| Administrator and staff profile | TBD | TBD |
| Administrator and staff logout | TBD | TBD |

### Technical Implementation

| Functionality | Shown at (MM:SS) | Presented by |
|---|---|---|
| Shared state and navigation | TBD | TBD |
| Firebase Authentication | TBD | TBD |
| Cloud Firestore integration | TBD | TBD |
| Backend data persistence | TBD | TBD |
| Loading state | TBD | TBD |
| Empty state | TBD | TBD |
| Error state and retry | TBD | TBD |
| Device feature and permission handling | TBD | TBD |
| Source code and architecture | TBD | TBD |

### Testing, Deployment, and Conclusion

| Functionality | Shown at (MM:SS) | Presented by |
|---|---|---|
| Automated testing | TBD | TBD |
| TypeScript type checking | TBD | TBD |
| Performance optimization | TBD | TBD |
| GitHub repository and commit history | TBD | TBD |
| GitHub contributors | TBD | TBD |
| EAS Build and APK | TBD | TBD |
| Known limitations | TBD | TBD |
| Project conclusion | TBD | TBD |

---

## Development Team

### Project Leader

**Sambalod, Jon Charles D.**

### Group Members

- Bayarcal, Angel June C.
- Janiola, Anna Marie S.
- Sabanal, Hernand T.
- Sajulga, Jon Elven
- Zamayla, Jols Ermee M.

## Team Roles and Assigned Responsibilities

| Member | Role | Main Tasks and Responsibilities |
|---|---|---|
| Sambalod, Jon Charles D. | Project Leader | Manages project activities, assigns tasks, and coordinates with the instructor. |
| Bayarcal, Angel June C. | UI/UX Designer | Designs the customer and administrative mobile interfaces using Figma. |
| Janiola, Anna Marie S. | Mobile Developer | Develops customer mobile functionalities using React Native and Expo. |
| Sabanal, Hernand T. | Mobile Developer | Develops the mobile administrative dashboard for administrators and approved employees using React Native and Expo. |
| Sajulga, Jon Elven | Backend Developer | Configures Firebase Authentication, Cloud Firestore, and Firebase integration. |
| Zamayla, Jols Ermee M. | Documentation and Tester | Prepares project documentation, conducts system testing, and records issues and feedback. |

## Team Collaboration

The development team uses Git and GitHub for source code management, project revisions, and collaboration.

Project responsibilities are assigned according to each member's designated role.

The team contribution report records completed tasks, development responsibilities, and supporting evidence of individual contributions.

Individual evaluation forms are submitted confidentially to the instructor and are not published in the public repository.

## Future Improvements

Potential future improvements include:

### Reporting and Inventory

- Expanded reporting and analytics.
- Improved inventory reporting.
- Improved inventory monitoring capabilities.
- Enhanced administrative reporting tools.

### User Experience

- Enhanced order and delivery notifications.
- Improved application accessibility.

### Technical Improvements

- Expanded automated test coverage.
- Further application performance optimization.

---

## Final Project Submission Links

| Requirement | Link |
|---|---|
| GitHub Repository | [SilkMart GitHub Repository](https://github.com/angeljunebayarcal-pixel/SILKMART-mobile-prog) |
| Final Video Demonstration | [Watch Final Project Demonstration](https://drive.google.com/file/d/15ExMcv_2lxSa4cP281dGbcE-kQz6HXDi/view?usp=sharing) |
| Android APK Build | [Download SilkMart APK](https://expo.dev/accounts/aj_bayarcal20/projects/mobile/builds/7a9dbd87-a521-4abd-8a42-183af77ccdd0) |

## Acknowledgment

The SilkMart development team would like to express its sincere appreciation to our instructor, Jomar C. Llevado, MIT, for his guidance, support, and knowledge throughout the development of this mobile application.

The team also acknowledges the Philippine Textile Research Institute (PTRI) in Barangay Imelda, Villanueva, Misamis Oriental, for providing the operational context and information that served as the foundation of this project.

This project demonstrates the practical application of mobile programming, user interface design, backend integration, database management, software testing, and collaborative application development.

---

**Developed by the SilkMart Development Team**

BSIT 3D  
IT313 – Mobile Programming  
University of Science and Technology of Southern Philippines  
Villanueva Campus  
School Year 2026–2027
