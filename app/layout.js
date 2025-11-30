export const metadata = {
  title: "Mini Audit Trail Generator",
  description: "Tiny SaaS-style app that tracks text changes and builds an audit trail.",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
