import "./globals.css";

export const metadata = {
  title: "Horology Haven",
  description: "Where Time Becomes Timeless",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50">
        {children}
      </body>
    </html>
  );
}
