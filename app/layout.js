import './globals.css';

export const metadata = {
  title: 'FASENSE',
  description: 'Facade design and evaluation platform'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/legacy/styles.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
