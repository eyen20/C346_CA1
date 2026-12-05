# Income & Expense Tracker

A React Native (Expo) mobile app for tracking income and expenses grouped by category, persisting entries locally with `AsyncStorage`, and viewing a summary with surplus or deficit calculations.

## Features

- View income and expense entries grouped by category using `SectionList` with custom headers and icons
- Add and edit entries with `type` (`Income` or `Expense`) and `category` selection (locking `Income` entries to the `INCOME` category)
- Persist data locally across app sessions using `AsyncStorage` and `JSON` serialization
- Tap the top summary banner to view total income, total expenses, and surplus or deficit status
- Color-coded amounts (`+` in green for income, `-` in red for expenses)

## Screenshots

### Home Screen
<img alt="Home screen showing grouped income and expense items" src="Screenshots/Home.png" height="240" />

### Summary Alert
<img alt="Summary alert showing total income, total expenses, and surplus or deficit" src="Screenshots/Summary.png" height="240" />

### Add / Edit Screen
<img alt="Add or edit screen with type and category pickers" src="Screenshots/AddEdit.png" height="240" />
