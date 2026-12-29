import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Island League",
  description: "La sfida tra i comuni della Sardegna!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
