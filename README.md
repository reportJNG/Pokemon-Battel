🎮 Pokemon Battle Mini Game
A modern, interactive Pokemon battle game built with Next.js 14, TypeScript, and React. Challenge a bot in a luck-based card selection battle with beautiful animations and responsive design.

🚀 Features
🎲 Luck-Based Gameplay: Choose cards blindly - left or right - and test your luck!

🤖 Bot Opponent: Battle against an AI opponent with randomly generated Pokemon

⚡ Power Calculation: Advanced battle system calculating Pokemon strength based on health, damage, and level

🎨 Themed Design: Modern UI with light/dark theme support

📱 Responsive: Fully responsive design for all devices

✨ Smooth Animations: Beautiful transitions between game states

🌓 Theme Support: Built-in dark/light mode using CSS variables

🎯 Game Flow
Start Screen → Introduction and game rules

Card Selection → Choose between left or right card (blind)

Battle Screen → View Pokemon stats and initiate battle

Result Screen → See if you won or lost, play again

🛠️ Tech Stack
Next.js 14 (App Router with Server Components)

TypeScript - Type safety and better developer experience

React Hooks - useState for state management

CSS Modules - Scoped styling with custom properties

Next/Image - Optimized image loading
🎮 How to Play
1. Installation
bash
npm install
# or
yarn install
# or
pnpm install
2. Development Server
bash
npm run dev
# or
yarn dev
# or
pnpm dev
Open http://localhost:3000 to start playing!

3. Game Rules
Click "Start Playing" to begin

Choose between left or right card (completely random)

View your Pokemon's stats vs the bot's Pokemon

Click "Start Battle!" to fight
🔧 API Integration
The game uses a Pokemon data loader (pokeloader) that fetches Pokemon information including:

Name

Picture

Level

Health

Damage

Type

📱 Responsive Breakpoints
Desktop: 1024px+

Tablet: 768px - 1023px

Mobile: < 768px

🎯 Component States
The game has 4 main states managed by React state:

Level 1: Welcome/Start screen

Level 2: Card selection screen

Level 3: Battle preparation screen

Level 4: Results screen

🎨 Design Features
Gradient backgrounds for buttons and titles

Card-based UI with subtle shadows

Hover animations for interactive elements

Loading states with animated text

Confetti animation for winner screen

Smooth transitions between screens
📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments
Pokemon is trademark of Nintendo

Inspired by classic Pokemon battle systems

Built with Next.js and React

🔗 Links
Next.js Documentation

TypeScript Documentation

React Documentation

Made with ❤️ by [hamza dev] | Pokemon Battle Mini Game