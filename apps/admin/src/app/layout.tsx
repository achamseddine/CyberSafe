import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CyberSafe Lebanon — Admin',
  description: 'Staff content, review and operations console for CyberSafe Lebanon.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <html lang="en" dir="ltr">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0 }}>{children}</body>
    </html>
  );
}
