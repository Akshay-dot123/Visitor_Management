# Testing Strategy & Test Cases
This document consists of test scenarios and test cases for testing.

# Limitation
--Push Notifications in Expo Go--: 
Could not implement Push Notification as Expo go removed remote push notification support from Expo Go starting in SDK 53, requiring a full EAS native build.

# Testing Environment
- Frontend: React Native, Expo Router
- Backend: Node.js, Express.js, MongoDB (Mongoose)
- Testing Type: Manual Testing

# Test Scenarios & Test Cases

# Module 1: Visitor Registrations
1) TC-01: Successfull Registration with all required fields
a. Open app.
b. Fill all `*` fields along with photo.
c. Click Submit.
Expected Result: API returns 201. QR Code Generated

02) TC-02: Validation: Missing required fields 
a. Leave some `*` fields blank
b. Click Submit.
Expected Result: Alert shown: "Please fill in all required fields." No API calls made.

3) TC-03: Image Capture or Selection 
a. Tap "Take Live Photo" or "Choose From Device"
b. Grant permissions.
Expected Result: Camera opens or Gallery opens. Selected image previews.

# Module 2: Staff Authentication
4) TC-04: Successful Staff Login
a. After running seeder,Enter valid email and password.
b. Click Login. 
Expected Result: Redirects to Dashboard.

05) TC-05; Invalid Credentials 
a. Enter wrong password or email.
Expected Result: Alert shown: "Invalid email or password".

6) TC-6: Logout
a. After successful Login.
b. Click Logout.
Expected Result: Token removed from storage. Redirects to Staff Login screen. Cannot go "back" to dashboard.

# Module 3: Staff Dashboard & Management
7) TC-07: QR Code Scanning
a. Tap "Scan Visitor QR"
b. Scan an visitor's QR. 
Expected Result: Fetches visitor details. Shows visitors details.