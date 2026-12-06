# FlappyJoke

## Run it
1. npx create-expo-app@latest FlappyJoke --template blank
2. cd FlappyJoke && npx expo install expo-audio expo-status-bar
3. Copy App.js, src/ and assets/ from this folder into the new project (overwrite App.js)
4. npx expo start  -> scan the QR code with Expo Go

## Make it yours (keep the same file names, or edit src/assets.js)
- assets/character.png  your friend's face (square PNG, transparent background looks best)
- assets/click.mp3      voice on every tap
- assets/dead.mp3       voice on game over
- assets/five.mp3       voice at score 5
- assets/ten.mp3        voice at score 10
- assets/pipe.png, background.png, ground.png  optional

## Tune difficulty
Edit src/constants.js (gravity, jump, speed, gap size, spacing).
