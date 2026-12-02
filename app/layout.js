import "./google-name.css";
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sakaba-taiyo-shimokitazawa.vercel.app';

const originalMetadata = {
  metadataBase: new URL(siteUrl),
  title: '酒場たいよう｜下北沢の九州料理・海鮮・壱岐牛の居酒屋',
  description: '酒場たいようは東京都世田谷区代沢、下北沢駅南西口から徒歩約5分の居酒屋。壱岐牛の炙り肉寿司、九州料理、海鮮、もつ鍋、焼酎や日本酒をご案内します。',
  alternates: { canonical: '/' },
  openGraph: {
    title: '酒場たいよう｜下北沢の九州料理・海鮮居酒屋',
    description: '下北沢駅から徒歩約5分。壱岐牛、九州料理、海鮮を楽しめる酒場たいようの店舗情報・営業時間・予約・アクセス。',
    url: '/', siteName: '酒場たいよう', locale: 'ja_JP', type: 'website'
  },
  twitter: { card: 'summary', title: '酒場たいよう｜下北沢の居酒屋', description: '九州料理・壱岐牛・海鮮、営業時間、予約、アクセスのご案内。' },
  robots: { index: true, follow: true },
  verification: { google: 'ayHXvvh7MAYyEd0yabm5xYrI98qeN_1bfcLkvUPkbrM' }
};

export default function RootLayout({ children }) {
  return <html lang="ja"><body>{children}</body></html>;
}

export const metadata = {...originalMetadata, title:"酒場たいよう", openGraph:{...originalMetadata.openGraph,title:"酒場たいよう"},twitter:{...originalMetadata.twitter,title:"酒場たいよう"}};
