import '@fontsource/saira/400.css';
import '@fontsource/saira/500.css';
import '@fontsource/saira/600.css';
import '@fontsource/saira/700.css';
import './globals.css';

export const metadata = {
  title: 'FitBegin | Unleash your potential',
  description: 'Explore FitBegin fitness facilities, personal training, group classes and expert coaching.',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
