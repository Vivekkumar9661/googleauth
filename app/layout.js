// app/layout.js
import "./globals.css";
import AuthProvider from "./providers"; // FIXED IMPORT

export const metadata = {
  title: "My App",
  description: "Google Login System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
