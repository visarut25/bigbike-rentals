import "./globals.css";

export const metadata = {
  title: "BigBike Rental",
  description: "BigBike rental website",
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