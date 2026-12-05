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
Top:

<img alt="Top Home Page.png" height="200" src="Screenshots/Top%20Home%20Page.png" width="100"/>

Bottom:

<img alt="Bottom Home Page.png" height="200" src="Screenshots/Bottom%20Home%20Page.png" width="100"/>

### Add / Edit Screen
Add Page:

<img alt="Add Page.png" height="200" src="Screenshots/Add%20Page.png" width="100"/>

Edit Page:

<img alt="Edit Page.png" height="200" src="Screenshots/Edit%20Page.png" width="100"/>

### Summary Alert Message

<img alt="Alert Message for Summary.png" height="200" src="Screenshots/Alert%20Message%20for%20Summary.png" width="100"/>
