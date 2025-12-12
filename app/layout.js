import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.scss';

export const metadata = {
  title: 'Mahmoud Akram - Full Stack Developer',
  description: 'Portfolio of Mahmoud Akram (vkram) - Full Stack Developer & WordPress Specialist',
  keywords: ['Full Stack Developer', 'WordPress', 'Laravel', 'Node.js', '.NET', 'Next.js'],
  authors: [{ name: 'Mahmoud Akram' }],
  openGraph: {
    title: 'Mahmoud Akram - Full Stack Developer',
    description: 'Portfolio of Mahmoud Akram (vkram) - Full Stack Developer & WordPress Specialist',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
