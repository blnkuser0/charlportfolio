import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import LoadingScreen from '../components/LoadingScreen';
import ChatWidget from '../components/ChatWidget';
import RevealOnScroll from '../components/RevealOnScroll';

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata = {
  title: 'Charl Eduard Narvaez · Full Stack Developer',
  description:
    'Portfolio of Charl Eduard Narvaez, a full-stack developer building web apps, APIs, and internal tools with Next.js, Node.js, and TypeScript.',
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
  ],
};

/* Apply the saved theme before first paint to avoid a flash of the wrong theme */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark');}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className={`${inter.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" href="/code.png" type="image/png" />
      </head>
      <body>
        <LoadingScreen />
        {children}
        <ChatWidget />
        <RevealOnScroll />
      </body>
    </html>
  );
}
