# 🍔 Neon Bites 3D - Cyberpunk Food Delivery App

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![React Three Fiber](https://img.shields.io/badge/Three.js-R3F-black) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-v3-38B2AC) ![Zustand](https://img.shields.io/badge/State-Zustand-orange)

**Neon Bites 3D** is an immersive, futuristic food ordering experience built with Next.js and React Three Fiber. It features real-time 3D model interaction, a "Cyberpunk" aesthetic, and a fully functional shopping cart system.

## ✨ Features

- **🎨 Immersive 3D Experience:** Interactive food models that float, rotate, and react to user interaction.
- **🌗 Cyberpunk Aesthetic:** Dark mode UI with Neon Orange (#FF3D00) and Cyan (#00E5FF) accents.
- **🛒 State Management:** Global cart management using **Zustand** (Add, Remove, Calculate Total).
- **⚡ High Performance:** Optimized 3D rendering with `@react-three/drei` and `suspense`.
- **📱 Fully Responsive:** Works seamlessly on desktop and mobile devices.
- **🔄 Dynamic Routing:** Clean navigation between Home, Menu, and Cart pages.

## 🛠️ Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **3D Engine:** [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) (Three.js)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animations:** CSS Transitions & R3F Float/OrbitControls

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone [[https://github.com/techochat/restaurant-3d.git](https://github.com/TechoChat/restaurant-3d)]
   cd restaurant-3d
   ```

2. **Install dependencies:**
    ```bash
    npm install
    ```

3. **Run the development server:**
    ```bash
    npm run dev
    ```

4. **Open the app**
Visit http://localhost:3000 in your browser.

## 📂 Project Structure

```bash
/restaurant-3d
├── app/
│   ├── layout.tsx       # Global layout (Fonts, Meta tags)
│   ├── globals.css      # Global styles & Tailwind directives
│   ├── page.tsx         # Homepage (Hero Section)
│   ├── menu/page.tsx    # Menu Grid & 3D Preview
│   └── cart/page.tsx    # Cart Summary & Checkout
├── components/
│   ├── FoodScene.tsx    # The 3D Canvas & Model Logic
│   ├── Navbar.tsx       # Navigation & Cart Counter
│   └── ...
├── public/
│   └── models/          # .glb 3D files (burger.glb, pizza.glb, etc.)
├── store/
│   └── cartStore.ts     # Zustand Store (Cart Logic)
├── tailwind.config.ts   # Custom Colors (Neon/Dark Theme)
└── postcss.config.mjs   # PostCSS Configuration
```

## 🎨 Customization
**Changing Colors**
The project uses a centralized color palette in tailwind.config.ts. You can change the theme by editing these hex codes:
```TypeScript
colors: {
  primary: "#FF3D00",   // Main Accent (Neon Orange)
  secondary: "#00E5FF", // Secondary Accent (Cyan)
  dark: "#0F0F0F",      // Background Color
  card: "#1E1E1E",      // Card Background
}
```

**Adding New 3D Models**
1. Place your .glb file in public/models/.

2. Update components/FoodScene.tsx to handle the new item name:

```TypeScript
if (itemName.includes("sushi")) modelPath = "/models/sushi.glb";
```

3. Update app/menu/page.tsx to include the new item in the MENU_ITEMS array.

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License
This project is open-source and available under the [MIT License](https://www.google.com/search?q=LICENSE).