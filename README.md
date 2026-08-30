# Prerequisites
Must have the following installed on your system:
1. Node.js (v16 or higher) & npm
2. Expo Go App (Installed on physical device from play store)
3. MongoDB Atlas Account (Free tier is sufficient)


# General Work Flow of the application
1) Staff has a specific email and password stored in DB(given below), so after login they can scan visitors QR code along with the details.
They can also add visitor if required and can see other visitor details too.
2) Visitors registers along with their photo and other details, after a few seconds QR code is generated and displayed on UI with status of auto approval


# 1 Backend:
Install and setup Nodejs in your system
Then clone code from github
Create a mongodb atlas account(free tier) --> Add ip address of your system to connect --> Click on Create database --> Create a db named "visitor_management" and collection named 'visitors'.
Go to server folder and run npm install and run nodemon index.js
Now run seederStaff.js only once using command "node seederStaff.js", this will create a staff in mongo atlas with credentials of Email "manager@park.com" and password: "password123"

Install file from https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe in your system
Now run Windows powersehll command:-  "cd $HOME\Downloads" and ".\cloudflared-windows-amd64.exe tunnel --url http://localhost:5000"
You will get URI in powershell copy and paste in "BASE_URL" varaible in .env file of server folder(Backend), also same url should be pasted in frontend(named "mobile" folder) of .env file with varaible named "EXPO_PUBLIC_BASE_URI" 
The URI looks something like this: "https://cheats-fundamentals-improvement-concerning.trycloudflare.com" ![alt text](image.png)
Note: Add "/api" after URL for frontend and nothing for backend


# 2 Frontend:
Move to "mobile" folder and then run command "node expo start --tunnel"
Install expo go App from Play Store and scan QR Code displayed from above command
Move TESTING.md file for test cases and scenarios