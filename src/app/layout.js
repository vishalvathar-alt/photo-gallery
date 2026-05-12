import "./globals.css";
export const metadata = { title: "Photo Gallery", description: "Open source gallery" };
export default function RootLayout({ children }) { return <html lang="en"><body>{children}</body></html>; }