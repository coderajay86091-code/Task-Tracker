import "./globals.css";

export const metadata = {
  title: "Task Tracker",
  description: "Task Tracker built using Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}