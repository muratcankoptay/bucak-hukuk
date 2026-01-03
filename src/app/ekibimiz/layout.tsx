import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ekibimiz',
  description: 'Buçak Hukuk Bürosu avukat kadrosu. Av. Mehmet Burak Buçak ve deneyimli ekibimiz hakkında bilgi edinin. Ceza, ticaret, aile ve iş hukuku uzmanları.',
  openGraph: {
    title: 'Ekibimiz | Buçak Hukuk Bürosu',
    description: 'Alanında uzman avukatlarımızla tanışın.',
  },
};

export default function EkibimizLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
