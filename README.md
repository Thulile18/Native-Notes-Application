# Native Notes Application


## Socialify Image:


<img src="https://socialify.git.ci/Thulile18/Native-Notes-Application/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="Native-Notes-Application" width="640" height="320" />


React Native notes app built with Expo Router and AsyncStorage.

## Features
- Register, login and logout (passwords are hashed with SHA-256)
- Protected routes (logged in users cannot see login/register)
- Update profile (username, email, password)
- Notes in Work, Study and Personal tabs
- Add, view, edit (with edited timestamp) and delete notes
- Search by words and sort by date added

## Folders
- app/  = screens (routing)
- src/  = components, constants, context, styles, types, utils

## Run
1. npm install
2. npx expo install --fix   (matches package versions to your Expo version)
3. npx expo start
