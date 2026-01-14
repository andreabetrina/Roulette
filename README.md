# 🎰 Double Roulette React App

A minimalistic React application featuring two parallel spinning roulette wheels with customizable slots.

## 🎨 Color Palette

- **Burnt Gold** (#C19A3F) - Primary accents, borders, active slot
- **Ash Black** (#1C1C1C) - Background
- **Rust Brown** (#6B3E26) - Buttons, hover states
- **Stone Gray** (#5A5A5A) - Secondary text, borders
- **Parchment** (#EAD7B7) - Slot background, text areas

## ✨ Features

- ✅ Two parallel roulettes spinning simultaneously
- ✅ Single button to spin both roulettes
- ✅ Four customizable slots per roulette
- ✅ Editable slot text with real-time updates
- ✅ Smooth vertical spin animation
- ✅ Random winner selection after spin
- ✅ Glowing effect on selected slots
- ✅ Inputs disabled during spinning
- ✅ Fully responsive design
- ✅ Minimalistic, clean UI

## 📁 Project Structure

```
Roulette/
├── src/
│   ├── components/
│   │   ├── Roulette.jsx       # Reusable roulette component
│   │   ├── Roulette.css        # Roulette styles
│   │   ├── Slot.jsx            # Individual slot component
│   │   ├── Slot.css            # Slot styles
│   │   ├── Controls.jsx        # Input controls & spin button
│   │   └── Controls.css        # Controls styles
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # App-level styles
│   ├── main.jsx                # React entry point
│   └── index.css               # Global base styles
├── index.html                  # HTML template
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

## 🎮 How to Use

1. **Edit Slot Text:** Use the input fields under "Roulette 1 Options" and "Roulette 2 Options" to customize the text for each slot (max 20 characters)

2. **Spin the Roulettes:** Click the "SPIN BOTH ROULETTES" button to start the animation

3. **View Results:** After the 3-second spin animation, both roulettes will display their selected results with a glowing effect

4. **Spin Again:** Click the button again to spin with new random results

## 🛠️ Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **CSS3** - Styling with animations
- **Functional Components** - Modern React hooks

## 🎯 Component Details

### App.jsx
Main component that manages state for both roulettes, handles spin logic, and coordinates child components.

### Roulette.jsx
Reusable roulette component displaying the spinning wheel with slots. Features:
- Vertical scroll animation
- Multiple slot copies for continuous effect
- Selection indicator
- Result display

### Slot.jsx
Individual slot component with:
- Text display
- Selected state styling
- Blur effect during spin

### Controls.jsx
Input controls component featuring:
- 8 editable input fields (4 per roulette)
- Animated spin button
- Disabled state during spinning

## 📱 Responsive Design

The app is fully responsive and adapts to:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🎨 Animations

- **Spin Animation:** 3-second cubic-bezier easing for smooth deceleration
- **Glow Effect:** Pulsing glow on selected slots
- **Button Pulse:** Subtle pulse effect during spinning
- **Result Appearance:** Smooth fade-in animation

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

---

**Built with ❤️ using React and Vite**
