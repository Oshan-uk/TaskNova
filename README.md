<div align="center">

<img src="assets/readme/banner.svg" width="100%" alt="TaskNova - Plan Better. Stay Organized. Achieve More."/>

<br/>

<a href="https://github.com/Oshan-uk/TaskNova">
  <img src="https://img.shields.io/badge/GitHub-Repository-7952D6?style=for-the-badge&logo=github&logoColor=white" />
</a>
<img src="https://img.shields.io/badge/React_Native-0.88.1-61DAFB?style=for-the-badge&logo=react&logoColor=black"/>
<img src="https://img.shields.io/badge/Expo-SDK_58-7952D6?style=for-the-badge&logo=expo&logoColor=white"/>
<img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white"/>

</div>

<img src="assets/readme/divider.svg" width="100%" alt=""/>

<div align="center">

<img src="assets/images/icon.png" width="130" alt="TaskNova App Icon" style="border-radius:28px"/>

## ✧ A Smarter Way to Stay Organized ✧

TaskNova is a modern, cross-platform task management app that helps you organize daily activities, manage priorities, track progress and stay productive.

Built with **React Native, Expo, TypeScript and Firebase**, it pairs powerful task management with an elegant **purple glassmorphism** interface.

</div>

<img src="assets/readme/divider.svg" width="100%" alt=""/>

<div align="center">

## 🎬 Application Demo

Explore the interface, animations, task workflow and major features.

<a href="YOUR_YOUTUBE_VIDEO_URL">
  <img src="assets/images/tasknova-splash.png" width="520" alt="Watch TaskNova Demo"/>
  <br/>
  <b>▶ Watch the full application demo</b>
</a>

</div>

<img src="assets/readme/divider.svg" width="100%" alt=""/>

<div align="center">

## ✨ Designed for Productivity

<img src="assets/readme/features.svg" width="100%" alt="TaskNova features: smart tasks, priorities and categories, due dates, reminders, cloud sync, beautiful UI"/>

</div>

<img src="assets/readme/divider.svg" width="100%" alt=""/>

<div align="center">

## 📱 Application Showcase

</div>

### 01 — Welcome & Authentication

<table>
<tr>
<td align="center" width="50%">
<b>WELCOME EXPERIENCE</b><br/><br/>
<img src="docs/screenshots/01-welcome.png" width="230" alt="Welcome Screen"/>
</td>
<td align="center" width="50%">
<b>AUTHENTICATION</b><br/><br/>
<img src="docs/screenshots/02-authentication.png" width="230" alt="Authentication Screen"/>
</td>
</tr>
</table>

### 02 — Dashboard & Task Management

<table>
<tr>
<td align="center" width="50%">
<b>HOME DASHBOARD</b><br/><br/>
<img src="docs/screenshots/03-home.png" width="230" alt="Home Dashboard"/>
</td>
<td align="center" width="50%">
<b>TASK MANAGEMENT</b><br/><br/>
<img src="docs/screenshots/04-tasks.png" width="230" alt="Tasks Screen"/>
</td>
</tr>
<tr>
<td align="center" width="50%">
<b>CREATE & EDIT TASKS</b><br/><br/>
<img src="docs/screenshots/05-add-task.png" width="230" alt="Add Task Screen"/>
</td>
<td align="center" width="50%">
<b>COMPLETED ACTIVITIES</b><br/><br/>
<img src="docs/screenshots/06-completed.png" width="230" alt="Completed Tasks"/>
</td>
</tr>
</table>

### 03 — Personalization & Settings

<table>
<tr>
<td align="center" width="50%">
<b>USER PROFILE</b><br/><br/>
<img src="docs/screenshots/07-profile.png" width="230" alt="Profile Screen"/>
</td>
<td align="center" width="50%">
<b>APP SETTINGS</b><br/><br/>
<img src="docs/screenshots/08-settings.png" width="230" alt="Settings Screen"/>
</td>
</tr>
</table>

<img src="assets/readme/divider.svg" width="100%" alt=""/>

<div align="center">

## 🛠️ Built With Modern Technologies

</div>

<table>
<tr>
<td align="center" width="33%">

**FRONTEND**

<img src="https://skillicons.dev/icons?i=react,ts&theme=dark" width="120"/>

React Native · TypeScript · Expo Router

</td>
<td align="center" width="33%">

**BACKEND & DATABASE**

<img src="https://skillicons.dev/icons?i=firebase&theme=dark" width="60"/>

Firebase Authentication · Cloud Firestore · AsyncStorage

</td>
<td align="center" width="33%">

**DEVELOPMENT TOOLS**

<img src="https://skillicons.dev/icons?i=git,github,vscode,androidstudio&theme=dark" width="160"/>

Git & GitHub · VS Code · Android Studio

</td>
</tr>
</table>

### Additional Libraries

| Library                 | Usage                 |
| ----------------------- | --------------------- |
| Expo Notifications      | Task reminders        |
| React Native Reanimated | Animations            |
| Expo Linear Gradient    | Gradient backgrounds  |
| Expo Blur               | Glassmorphism effects |
| Expo Image              | Image rendering       |
| React Native SVG        | Custom graphics       |
| AsyncStorage            | Local persistence     |

<img src="assets/readme/divider.svg" width="100%" alt=""/>

<div align="center">

## 🏗️ Project Architecture

</div>

<details>
<summary><b>📂 View Project Structure</b></summary>

```text
TaskNova/
│
├── assets/
│   ├── images/
│   ├── readme/
│   └── expo.icon/
│
├── docs/
│   └── screenshots/
│
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── add.tsx
│   │   ├── tasks.tsx
│   │   ├── completed.tsx
│   │   ├── profile.tsx
│   │   └── settings.tsx
│   │
│   ├── components/
│   │   ├── auth/
│   │   ├── onboarding/
│   │   ├── ui/
│   │   ├── animated-icon.tsx
│   │   ├── app-tabs.tsx
│   │   ├── task-card.tsx
│   │   └── Skeleton.tsx
│   │
│   ├── config/
│   │   └── firebase.ts
│   │
│   ├── constants/
│   │   └── theme.ts
│   │
│   ├── contexts/
│   │   ├── auth-context.tsx
│   │   └── theme-context.tsx
│   │
│   ├── hooks/
│   │
│   ├── services/
│   │   ├── task.service.ts
│   │   └── notification.service.ts
│   │
│   └── types/
│
├── app.json
├── eas.json
├── package.json
└── README.md
```

</details>

<img src="assets/readme/divider.svg" width="100%" alt=""/>

<div align="center">

## 🚀 Get Started

</div>

### Prerequisites

- Node.js
- npm
- Git
- Android Studio (for Android development)
- Firebase account

### 01 — Clone the Repository

```bash
git clone https://github.com/Oshan-uk/TaskNova.git
cd TaskNova
```

### 02 — Install Dependencies

```bash
npm install
```

### 03 — Configure Firebase

Create a project at the [Firebase Console](https://console.firebase.google.com/) and enable:

- Firebase Authentication (Email/Password)
- Cloud Firestore

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
```

### 04 — Run the Application

```bash
npx expo start
```

| Platform | Command                |
| -------- | ---------------------- |
| Android  | `npx expo run:android` |
| iOS      | `npx expo run:ios`     |
| Web      | `npx expo start --web` |

<img src="assets/readme/divider.svg" width="100%" alt=""/>

<div align="center">

## 🔐 Security & Data

</div>

- Firebase Authentication handles user login and registration.
- Cloud Firestore stores task information.
- Environment variables hold Firebase configuration.
- Firestore Security Rules should restrict users to their own data.
- Never commit `.env` files or expose sensitive credentials.

<img src="assets/readme/divider.svg" width="100%" alt=""/>

<div align="center">

## 🔮 Future Enhancements

</div>

- Advanced productivity analytics
- Calendar-based task visualization
- Recurring tasks
- Additional task customization
- Enhanced notification scheduling

<img src="assets/readme/divider.svg" width="100%" alt=""/>

<div align="center">

## 👨‍💻 Meet the Developer

### OSHAN UDEESHA KULATHUNGA

**Undergraduate Student | Aspiring Full Stack Developer**

Passionate about software engineering, mobile application development, full-stack technologies and creating meaningful digital experiences.

<a href="https://github.com/Oshan-uk">
  <img src="https://img.shields.io/badge/GitHub-Oshan--uk-7952D6?style=for-the-badge&logo=github&logoColor=white"/>
</a>
<a href="https://www.youtube.com/@OshanUdeeshaOfficial">
  <img src="https://img.shields.io/badge/YouTube-Oshan_Udeesha_Official-FF0000?style=for-the-badge&logo=youtube&logoColor=white"/>
</a>

<br/><br/>

<img src="assets/images/icon.png" width="80" alt="TaskNova Logo"/>

### ✦ TASKNOVA ✦

**Organize Your Day. Own Your Productivity.**

Made with ❤️ by Oshan Udeesha

</div>