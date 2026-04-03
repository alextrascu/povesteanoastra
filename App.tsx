@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&family=Inter:wght@100..900&family=Pacifico&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-romantic: "Dancing Script", cursive;
  --font-cursive: "Pacifico", cursive;

  --color-love-50: #fff1f2;
  --color-love-100: #ffe4e6;
  --color-love-200: #fecdd3;
  --color-love-300: #fda4af;
  --color-love-400: #fb7185;
  --color-love-500: #f43f5e;
  --color-love-600: #e11d48;
  --color-love-700: #be123c;
  --color-love-800: #9f1239;
  --color-love-900: #881337;
}

@layer base {
  body {
    @apply bg-love-50 text-love-900 font-sans;
  }
}

.fog-overlay {
  backdrop-filter: blur(8px);
  background-color: rgba(255, 241, 242, 0.7);
}
