# Adaptivin - Smart Learning Platform

Platform pembelajaran adaptif untuk guru, siswa, dan orang tua yang dibangun dengan Next.js 14, TypeScript, dan Tailwind CSS.

## 🚀 Fitur

- **Multi-Role Dashboard**: Interface terpisah untuk Guru, Siswa, dan Orang Tua
- **Komponen UI Reusable**: Button, Input, Select, Card, Badge, Table, Tabs, Modal
- **Aksesibilitas Penuh**: ARIA labels, navigasi keyboard, screen reader support
- **Responsive Design**: Mobile-first design dengan sidebar yang adaptif
- **Real-time Quiz Timer**: Timer quiz dengan notifikasi visual dan audio
- **Mock Data**: Data dummy lengkap untuk development
- **Unit Testing**: Testing dengan Vitest dan React Testing Library

## 🎨 Brand & Design

- **Warna Utama**: `#2563EB` (blue-600)
- **Warna Aksen**: `#F59E0B` (amber-500)
- **Typography**: Geist Sans (dengan fallback ke Inter)
- **Design System**: Consistent spacing, colors, dan typography

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Testing**: Vitest + React Testing Library
- **State Management**: React Hooks
- **Package Manager**: npm

## 📁 Struktur Project

```
src/
├── app/                    # Next.js App Router pages
│   ├── _mock/             # Mock data dan types
│   ├── guru/              # Dashboard guru
│   ├── siswa/             # Dashboard siswa
│   ├── ortu/              # Dashboard orang tua
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/            # Reusable components
│   ├── ui/                # UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Table.tsx
│   │   ├── Tabs.tsx
│   │   ├── Modal.tsx
│   │   └── __tests__/     # Component tests
│   ├── layout/            # Layout components
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── AppLayout.tsx
│   └── QuizTimer.tsx      # Quiz timer component
├── lib/                   # Utility functions
│   └── utils.ts
├── types/                 # TypeScript type definitions
│   └── index.ts
└── test/                  # Test setup
    └── setup.ts
```

## 🚦 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**: Navigate to [http://localhost:3000](http://localhost:3000)

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## 🎯 Role-Based Access

### 👨‍🏫 Guru (/guru)
- Dashboard dengan statistik kelas
- Kelola kuis dan tugas
- Monitoring aktivitas siswa
- Laporan perkembangan

### 👨‍🎓 Siswa (/siswa)
- Dashboard pribadi dengan deadline
- Kerjakan kuis dan tugas
- Lihat nilai dan ranking
- Timer quiz interaktif

### 👨‍👩‍👧‍👦 Orang Tua (/ortu)
- Monitor perkembangan anak
- Komunikasi dengan guru
- Laporan akademik
- Jadwal dan kehadiran

## 🎮 Komponen UI

### Button
```tsx
<Button variant="primary" size="md" onClick={handleClick}>
  Click me
</Button>
```

### Input
```tsx
<Input 
  label="Email"
  type="email"
  value={email}
  onChange={setEmail}
  required
/>
```

### QuizTimer
```tsx
<QuizTimer 
  totalTime={1800}
  onTimeUp={() => alert('Time up!')}
  autoStart
/>
```

## ♿ Aksesibilitas

- **Keyboard Navigation**: Semua komponen dapat diakses via keyboard
- **Screen Reader**: ARIA labels dan descriptions lengkap
- **Focus Management**: Focus indicators yang jelas
- **Color Contrast**: Memenuhi WCAG 2.1 AA standards
- **Skip Links**: Navigation shortcuts untuk screen readers

## 🎨 Customization

### Warna Brand
```css
/* globals.css */
:root {
  --primary: #2563eb;      /* Blue-600 */
  --accent: #f59e0b;       /* Amber-500 */
}
```

### Tailwind Config
```js
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      primary: { 600: '#2563eb' },
      accent: { 500: '#f59e0b' }
    }
  }
}
```

## 📱 Responsive Design

- **Mobile First**: Design dimulai dari mobile screen
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Sidebar**: Collapsible pada mobile, fixed pada desktop
- **Navigation**: Hamburger menu pada mobile

## 🔧 Development

### Mock Data
Data dummy tersedia di `src/app/_mock/data.ts` dengan types lengkap untuk:
- Users (Guru, Siswa, Orang Tua)
- Kelas dan Mata Pelajaran
- Kuis dan Tugas
- Nilai dan Laporan

### Type Safety
TypeScript types lengkap untuk semua komponen dan data structures di `src/types/index.ts`.

### Testing Strategy
- **Unit Tests**: Komponen UI dengan RTL
- **Integration Tests**: User interactions dan workflows
- **Accessibility Tests**: Screen reader dan keyboard navigation

## 🚀 Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📄 License

MIT License - Feel free to use this project for educational purposes.
