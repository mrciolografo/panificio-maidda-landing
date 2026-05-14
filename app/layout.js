import './globals.css';

export const metadata = {
  title: 'Panificio Maidda a Noto | Grani antichi siciliani',
  description: 'Panificio Maidda a Noto: pane, sfincioni, lumere, scacce e specialità artigianali preparate con grani antichi siciliani.',
  openGraph: {
    title: 'Panificio Maidda a Noto',
    description: 'Nel cuore di Noto, a pochi passi dalla Cattedrale, il profumo del pane appena sfornato e dei grani antichi siciliani.',
    images: ['/images/sfincione-rosso.jpg']
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
