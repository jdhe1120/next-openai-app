import './globals.css';

export const metadata = {
  title: 'Devil\'s Advocate Chatbot',
  description: 'A specialized chatbot designed to challenge your statements and beliefs with thoughtful counterarguments.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
