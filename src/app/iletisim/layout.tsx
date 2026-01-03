import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'İletişim',
  description: 'Buçak Hukuk Bürosu iletişim bilgileri. Ücretsiz ön görüşme için hemen arayın veya form doldurun. Adres: İstanbul. Tel: +90 555 123 45 67',
  openGraph: {
    title: 'İletişim | Buçak Hukuk Bürosu',
    description: 'Ücretsiz ön görüşme için bizimle iletişime geçin. 7/24 WhatsApp desteği.',
  },
};

export default function IletisimLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
