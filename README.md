# 💸 Bills Manager App (React Native + Firebase)
A modern **Bills Management App** built with **React Native**, using **Firebase** and APIs for real-time data handling.
Focuses on **clean UI, smooth UX, and practical mobile app architecture**.
---

## 🚀 Features
* ➕ Add new bills
* 📋 Fetch and display bills from API / Firebase
* 🗑️ Delete bills with confirmation
* 📅 Pick due date (restricted to 2026)
* 📂 Select category using modal
* 🔄 Real-time updates with Firebase
* 🎨 Modern UI with gradients and NativeWind

---

## 🧠 Concepts Used
* React Native components
* Stack Navigation
* useState & async data handling
* API integration (CRUD operations)
* Firebase (database / backend)
* Form handling & validation
* Modals & Date Picker
* Component-based architecture

---

## 📡 Data Handling
* Data fetched from **Firebase / API**
* Async operations:

  * GET → fetch bills
  * POST → add bill
  * DELETE → remove bill
* UI updates based on response

---
## 🔥 Firebase Integration
* Stores bills data in backend
* Handles:

  * Data persistence
  * Real-time updates (if enabled)
* Config stored in:

---

## 🧾 Form Features
* Fields:

  * Bill Name
  * Amount
  * Due Date (Date Picker)
  * Category (Modal)
* Validation:

  * All fields required
* Date restricted to **year 2026 only**

---
## 🧭 Navigation
* Stack Navigation
* Custom gradient header
* Screen flow:

  * Home → Add Bill → Back

---
## 🎨 Styling
* NativeWind (Tailwind for React Native)
* LinearGradient for buttons & header
* Clean and modern UI design
---

## 📦 Dependencies
```text id="t6k1mv"
- @react-navigation/native
- @react-navigation/native-stack
- expo-linear-gradient
- @react-native-community/datetimepicker
- @expo/vector-icons
- nativewind
- firebase
```

---
## 🎯 Goal of the Project
* Practice real-world app structure
* Work with APIs and Firebase
* Manage async data in React Native
* Build clean UI with reusable components

---
## 📌 Notes
* Uses Firebase as backend
* Supports basic CRUD operations
* Designed as a scalable starter app

---
## 👨‍💻 Author
Abdallah Wael
