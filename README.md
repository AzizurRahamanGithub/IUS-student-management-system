# IUS Student Management System

A simple React Native (Expo) mobile app for the International University of Scholars (IUS).

This project includes only two features:

1. **Student Registration Form** with validation
2. **Course Selection Dashboard** with course modals

---

## Required Software

Before you start, install the following on your computer:

1. **Node.js** (LTS version recommended)  
   Download: https://nodejs.org/

2. **npm** (comes with Node.js)

3. **Expo Go** app on your phone (optional, for testing on a real device)
   - Android: Google Play Store
   - iOS: App Store

4. **Git** (to clone or push the project)  
   Download: https://git-scm.com/

5. An Android Emulator or iOS Simulator (optional)
   - Android Studio for Android Emulator
   - Xcode for iOS Simulator (macOS only)

---

## Required Dependencies

The main project dependencies are:

- `expo` (SDK 54)
- `react`
- `react-native`
- `expo-status-bar`
- `@react-navigation/native`
- `@react-navigation/bottom-tabs`
- `react-native-screens`
- `react-native-safe-area-context`

All dependencies are listed in `package.json` and will be installed automatically with npm.

**Note:** This project uses Expo SDK 54 to match the Expo Go app from the Play Store / App Store (client version 54.0.8).

---

## How to Set Up the Project

### Option A: Clone from GitHub

```bash
git clone https://github.com/AzizurRahamanGithub/IUS-student-management-system.git
cd IUS-student-management-system
```

### Option B: If you already have the project folder

```bash
cd IUS-student-management-system
```

---

## How to Install Dependencies

Inside the project folder, run:

```bash
npm install
```

This will install all required packages from `package.json`.

---

## How to Run the Project

Start the Expo development server:

```bash
npm start
```

Or:

```bash
npx expo start
```

After the server starts, you will see a QR code in the terminal.

### Run on a phone (Expo Go)

1. Open the **Expo Go** app.
2. Scan the QR code from the terminal.
3. The app will open on your phone.

### Run on Android Emulator

```bash
npm run android
```

### Run on iOS Simulator (macOS only)

```bash
npm run ios
```

### Run on Web Browser

```bash
npm run web
```

---

## Project Structure

```text
IUS-student-management-system/
├── App.js                              # Main app with bottom tabs
├── assets/
│   └── ius-logo.png                    # IUS University logo
├── screens/
│   ├── StudentRegistrationScreen.js    # Task 1
│   └── CourseDashboardScreen.js        # Task 2
├── package.json
└── README.md
```

---

## How to Test Task 1 (Student Registration)

1. Open the app.
2. Go to the **Registration** tab.
3. Confirm the **IUS University logo** is shown at the top.
4. Leave all fields empty and press **Register**.
5. Confirm an error message appears under each empty field:
   - Student Name
   - Student ID
   - Email
   - Password
6. Fill in all fields with any values.
7. Press **Register** again.
8. Open the terminal/console and confirm this message appears:

   ```text
   Registration Successful
   ```

9. Confirm that:
   - All input fields are cleared
   - All error messages are removed

---

## How to Test Task 2 (Course Selection Dashboard)

1. Open the app.
2. Go to the **Courses** tab.
3. Confirm you see three buttons:
   - **CSE**
   - **EEE**
   - **BBA**
4. Press **CSE**.
5. Confirm a modal opens with:
   - Course name
   - Two colored boxes
   - Course description
   - **More Info** button
   - **Close** button
6. Press **More Info**.
7. Confirm this text appears on the screen:

   ```text
   Course information loaded
   ```

8. Press **Close** to close the modal.
9. Repeat the same steps for **EEE** and **BBA**.
10. Confirm each course opens its own different modal content.

---

## Design Notes

- The UI uses a simple maroon color scheme inspired by the IUS website: https://ius.edu.bd/
- The official IUS logo is used on the Student Registration screen.
- The design is kept clean and minimal with no extra pages or features.

---

## Troubleshooting

### `npm` command not found

Install Node.js from https://nodejs.org/ and restart your terminal.

### Expo QR code does not open the app

- Make sure your phone and computer are on the same Wi-Fi network.
- Or press `s` in the Expo terminal to switch to Tunnel mode.

### Module not found errors

Run this again:

```bash
npm install
```

### Port already in use

Stop other Expo/Node processes, then run:

```bash
npx expo start
```

---

## License

This project is for educational use.
