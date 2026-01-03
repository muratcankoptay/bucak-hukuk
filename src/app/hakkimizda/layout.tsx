import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hakkımızda',
  description: 'Buçak Hukuk Bürosu - Av. Mehmet Burak Buçak hakkında bilgi edinin. Güvenilir hukuki danışmanlık.',
  openGraph: {
    title: 'Hakkımızda | Buçak Hukuk Bürosu',
    description: 'Av. Mehmet Burak Buçak ve Buçak Hukuk ekibi hakkında detaylı bilgi.',
  },
};

export default function HakkimizdaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
