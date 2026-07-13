export const metadata = {
  title: "KTB Jewel Palace — CMS Studio",
  description: "Content management for KTB Jewel Palace website",
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
