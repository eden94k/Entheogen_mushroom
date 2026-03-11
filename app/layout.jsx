import './globals.css';
import Nav from '@/components/Nav';

export const metadata = {
  title: 'Entheogenic Mushrooms',
  description: 'Education, dosage guidance, and ceremony planning for entheogenic mushroom journeys.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <footer className="site-footer">
          &copy; {new Date().getFullYear()} Entheogenic Mushrooms &mdash; For educational purposes only.
        </footer>
      </body>
    </html>
  );
}
