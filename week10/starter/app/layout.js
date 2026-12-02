import "./globals.css";

export const metadata = {
  title: "Login App",
  description: "A super simple login demo.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
