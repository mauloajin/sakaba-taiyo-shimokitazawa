const reserve = 'https://www.hotpepper.jp/strJ003433337/yoyaku/';
const instagram = 'https://www.instagram.com/sakaba_taiyo/';
const tabelog = 'https://tabelog.com/tokyo/A1318/A131802/13278858/';
const official = 'https://www.josho-k.com/work/%E9%85%92%E5%A0%B4%E3%81%9F%E3%81%84%E3%82%88%E3%81%86/';
const hotpepper = 'https://www.hotpepper.jp/strJ003433337/';
const map = 'https://www.google.com/maps/search/?api=1&query=%E9%85%92%E5%A0%B4%E3%81%9F%E3%81%84%E3%82%88%E3%81%86%20%E4%B8%96%E7%94%B0%E8%B0%B7%E5%8C%BA%E4%BB%A3%E6%B2%A25-32-3';

const faqs = [
  ['酒場たいようはどこにありますか？', '東京都世田谷区代沢5-32-3 アクア下北 1Fにあります。小田急線・京王井の頭線の下北沢駅南西口から徒歩約5分です。'],
  ['酒場たいようの営業時間は？', '月・水・木・日・祝日は17:00〜翌1:00、金・土・祝前日は17:00〜翌5:00です。料理とドリンクのラストオーダー時刻は曜日により異なります。'],
  ['定休日はいつですか？', '定休日は火曜日です。火曜日が祝日の場合は営業と案内されています。臨時変更は予約ページやInstagramでご確認ください。'],
  ['予約はできますか？', 'ホットペッパーグルメや食べログからオンライン予約ができます。電話での問い合わせは03-6804-0773です。'],
  ['どのような料理がありますか？', '壱岐牛の炙り肉寿司、壱岐牛の肉じゃが、壱岐豆腐を使った麻婆豆腐、日替わりの鮮魚、九州料理、もつ鍋などが案内されています。仕入れにより内容は変わります。'],
  ['どのようなお酒がありますか？', '九州の焼酎や日本酒のほか、自家製サワー、ビール、ハイボール、ナチュラルワインなどが案内されています。'],
  ['下北沢駅からの行き方は？', '下北沢駅南西口から旧南口方面へ進み、ピュアロード周辺の路地に入った代沢5丁目にあります。徒歩の目安は約5分です。'],
  ['Where is Sakaba Taiyo?', 'Sakaba Taiyo is at Aqua Shimokita 1F, 5-32-3 Daisawa, Setagaya-ku, Tokyo, about a five-minute walk from the southwest exit of Shimokitazawa Station.'],
  ['What type of restaurant is Sakaba Taiyo?', 'It is a Japanese izakaya specializing in Kyushu dishes, Iki beef, seafood, motsunabe, shochu and sake.'],
  ['How can I reserve a table?', 'Online reservations are available through the linked booking pages. You can also call 03-6804-0773.']
];

const jpPlaces = ['下北沢','下北沢駅','下北沢南西口','下北沢南口','代沢','代沢五丁目','ピュアロード下北沢','北沢','世田谷代田','新代田','池ノ上','東北沢','東松原','梅ヶ丘','三軒茶屋','池尻大橋','世田谷区','東京都'];
const jpIntents = ['酒場たいよう','酒場 たいよう','居酒屋','九州料理','九州居酒屋','海鮮居酒屋','海鮮料理','壱岐牛','壱岐牛炙り肉寿司','肉寿司','もつ鍋','鮮魚','刺身','日本酒','九州焼酎','ナチュラルワイン','自家製サワー','飲み放題','宴会','ネット予約','予約','営業時間','定休日','アクセス'];
const jpKeywords = jpPlaces.flatMap(place => jpIntents.map(intent => `${place} ${intent}`));
const enPlaces = ['Shimokitazawa','Shimokitazawa Station','Shimokitazawa southwest exit','Daisawa','Kitazawa','Setagaya-Daita','Shin-Daita','Ikenoue','Higashi-Kitazawa','Higashi-Matsubara','Umegaoka','Sangenjaya','Setagaya Tokyo','Tokyo Japan'];
const enIntents = ['Sakaba Taiyo','Japanese izakaya','Kyushu restaurant','Kyushu cuisine','seafood izakaya','seafood restaurant','Iki beef','beef sushi','motsunabe','sashimi','Japanese sake','Kyushu shochu','natural wine','late night dining','restaurant reservation','online booking','opening hours','dinner','local dining','near station','Japanese restaurant'];
const enKeywords = enPlaces.flatMap(place => enIntents.map(intent => `${intent} ${place}`));

const restaurantLd = {
  '@context': 'https://schema.org', '@type': 'Restaurant',
  '@id': 'https://sakaba-taiyo-shimokitazawa.vercel.app/#restaurant',
  name: '酒場たいよう', alternateName: ['酒場 たいよう','Sakaba Taiyo','Sakaba Taiyō'],
  description: '東京都世田谷区代沢、下北沢駅から徒歩約5分の九州料理・海鮮居酒屋。壱岐牛、鮮魚、もつ鍋、九州の焼酎や日本酒を提供。',
  url: 'https://sakaba-taiyo-shimokitazawa.vercel.app/', telephone: '03-6804-0773', priceRange: '¥¥',
  servesCuisine: ['居酒屋','九州料理','海鮮','もつ鍋','Japanese Izakaya','Kyushu cuisine','Seafood'],
  address: { '@type':'PostalAddress', addressRegion:'東京都', addressLocality:'世田谷区', streetAddress:'代沢5-32-3 アクア下北 1F', addressCountry:'JP' },
  hasMap: map, sameAs: [official, instagram, tabelog, hotpepper], acceptsReservations: reserve,
  openingHoursSpecification: [
    { '@type':'OpeningHoursSpecification', dayOfWeek:['Monday','Wednesday','Thursday','Sunday'], opens:'17:00', closes:'01:00' },
    { '@type':'OpeningHoursSpecification', dayOfWeek:['Friday','Saturday'], opens:'17:00', closes:'05:00' }
  ]
};
const faqLd = { '@context':'https://schema.org', '@type':'FAQPage', mainEntity:faqs.map(([q,a]) => ({ '@type':'Question', name:q, acceptedAnswer:{ '@type':'Answer', text:a } })) };

function External({ href, children, className='' }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
}

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    <header className="nav"><a className="brand" href="#top"><b>酒場たいよう</b><span>下北沢</span></a><nav><a href="#features">特徴</a><a href="#menu">料理とお酒</a><a href="#info">店舗情報</a><a href="#access">アクセス</a><a href="#faq">FAQ</a><a href="#english">English</a></nav><External className="navCta" href={reserve}>予約する</External></header>
    <main id="top">
      <section className="hero refreshHero"><img className="refreshHeroPhoto" src="/images/refresh-hero.jpg" alt="酒場たいようの店舗写真" width="1080" height="1080" fetchPriority="high" /><div className="heroInner"><p className="kicker">SHIMOKITAZAWA · TOKYO</p><h1><small>酒場</small>たいよう<small>SAKABA TAIYO</small></h1><p className="enName">SAKABA TAIYO — KYUSHU IZAKAYA</p><p className="lead">九州の味覚と壱岐牛、<br/>鮮魚を下北沢で。</p><div className="actions"><External className="primary" href={reserve}>オンライン予約</External><External className="secondary" href={map}>Google Maps</External><a className="secondary" href="tel:0368040773">電話する</a></div></div><div className="heroMark" aria-hidden="true"><span>陽</span><i>TAIYO</i></div></section>
      <section className="intro" id="features"><div><p className="sectionNo">01 — ABOUT</p><h2>下北沢の路地で、<br/>九州の料理と酒を。</h2></div><div><p>酒場たいようは、東京都世田谷区代沢にある九州料理・海鮮の居酒屋です。下北沢駅南西口から徒歩約5分。長崎県壱岐島にゆかりを持つ店主が選ぶ九州の食材と、毎朝仕入れる鮮魚を酒場料理として提供しています。</p><p>名物として案内されるのは、目の前で炙って仕上げる壱岐牛の炙り肉寿司。壱岐牛の肉じゃが、壱岐豆腐を使った麻婆豆腐、日替わりの刺身、もつ鍋などと、九州の焼酎・日本酒、自家製サワー、ナチュラルワインを合わせられます。</p><ul className="chips"><li>下北沢駅 徒歩約5分</li><li>九州料理</li><li>壱岐牛</li><li>日替わり鮮魚</li><li>深夜営業日あり</li></ul></div></section><figure className="refreshPhotoBand"><img src="/images/refresh-detail.jpg" alt="酒場たいようの料理・店内写真" width="1179" height="1098" loading="lazy" /><figcaption>酒場たいよう</figcaption></figure>
      <section className="menu" id="menu"><p className="sectionNo">02 — FOOD & DRINK</p><div className="menuHead"><h2>料理とお酒</h2><p>当日の仕入れや季節により料理・価格は変わる場合があります。最新のメニューとコース内容は予約ページでご確認ください。</p></div><div className="courses"><article><span>SIGNATURE</span><h3>壱岐牛</h3><p>壱岐牛の炙り肉寿司、肉じゃがなど、長崎・壱岐の食材を生かした料理。</p></article><article><span>SEAFOOD</span><h3>鮮魚と九州料理</h3><p>日替わりの刺身、壱岐豆腐の麻婆豆腐、もつ鍋をはじめとする酒場料理。</p></article><article><span>DRINKS</span><h3>九州の酒</h3><p>九州焼酎、日本酒、自家製サワー、ビール、ハイボール、ナチュラルワイン。</p></article></div><External className="textLink" href={tabelog}>最新メニューとコースを見る</External></section>
      <section className="info" id="info"><p className="sectionNo">03 — INFORMATION</p><h2>店舗基本情報</h2><dl><div><dt>店名</dt><dd>酒場たいよう</dd></div><div><dt>英語・ローマ字表記</dt><dd>Sakaba Taiyo / Sakaba Taiyō</dd></div><div><dt>業態</dt><dd>居酒屋、九州料理、海鮮、もつ鍋</dd></div><div><dt>住所</dt><dd>東京都世田谷区代沢5-32-3 アクア下北 1F</dd></div><div><dt>電話番号</dt><dd><a href="tel:0368040773">03-6804-0773</a></dd></div><div><dt>営業時間</dt><dd>月・水・木・日・祝日 17:00〜翌1:00<br/>金・土・祝前日 17:00〜翌5:00</dd></div><div><dt>定休日</dt><dd>火曜日（祝日の場合は営業）</dd></div><div><dt>予約</dt><dd>オンライン予約・電話問い合わせ</dd></div><div><dt>最寄り駅</dt><dd>下北沢駅 南西口から徒歩約5分</dd></div></dl><div className="links"><External href={reserve}>予約ページ</External><External href={instagram}>Instagram</External><External href={tabelog}>食べログ</External><External href={hotpepper}>ホットペッパーグルメ</External><External href={official}>店舗紹介</External><External href={map}>Google Maps</External></div></section>
      <section className="access" id="access"><div><p className="sectionNo">04 — ACCESS</p><h2>下北沢・代沢、<br/>駅から徒歩約5分。</h2><address>東京都世田谷区代沢5-32-3<br/>アクア下北 1F</address><p>小田急小田原線・京王井の頭線「下北沢駅」南西口（旧南口方面）から徒歩約5分。下北沢ピュアロード周辺、代沢五丁目の路地にあります。</p><External className="primary" href={map}>Google Mapsで開く</External></div><div className="mapCard"><span className="coords">DAISAWA 5-32-3<br/>SETAGAYA · TOKYO</span><div className="seal">太陽</div><p>5 MIN. FROM<br/>SHIMOKITAZAWA STATION</p></div></section>
      <section className="english" id="english"><p className="sectionNo">06 — ENGLISH GUIDE</p><div className="enGrid"><div><h2>Sakaba<br/>Taiyo</h2><p>Sakaba Taiyo is a Japanese izakaya in Daisawa, about a five-minute walk from Shimokitazawa Station. It specializes in Kyushu cuisine, Iki beef and fresh seafood. Signature dishes listed by the restaurant include seared Iki beef sushi, Iki beef nikujaga and mapo tofu made with Iki tofu.</p><p>The drink selection includes Kyushu shochu, Japanese sake, house-made sours and natural wine. Opening hours vary by day. Online booking is available from the reservation link.</p></div><dl><div><dt>AREA</dt><dd>Shimokitazawa / Daisawa, Setagaya, Tokyo</dd></div><div><dt>ADDRESS</dt><dd>Aqua Shimokita 1F, 5-32-3 Daisawa, Setagaya-ku, Tokyo, Japan</dd></div><div><dt>CUISINE</dt><dd>Japanese izakaya, Kyushu cuisine, Iki beef, seafood, motsunabe</dd></div><div><dt>HOURS</dt><dd>Mon, Wed, Thu, Sun & holidays: 5:00 pm–1:00 am<br/>Fri, Sat & days before holidays: 5:00 pm–5:00 am</dd></div><div><dt>CLOSED</dt><dd>Tuesdays; open when Tuesday is a public holiday</dd></div><div><dt>ACCESS</dt><dd>About 5 minutes from the southwest exit of Shimokitazawa Station</dd></div><div><dt>RESERVATION</dt><dd><External href={reserve}>Book online</External></dd></div></dl></div></section>
      <section className="faq" id="faq"><p className="sectionNo">05 — FAQ</p><h2>よくあるご質問</h2>{faqs.map(([q,a], i) => <details key={q} open={i===0}><summary>{q}</summary><p>{a}</p></details>)}</section>
      <section className="keywords"><p className="sectionNo">SEARCH GUIDE</p><h2>店舗名・料理・周辺エリアから探す</h2><p>酒場たいようを、下北沢・代沢などの地域名、九州料理・壱岐牛・海鮮・もつ鍋・予約などの目的から探すための関連語です。</p><details><summary>日本語の関連検索語（{jpKeywords.length}語）</summary><p>{jpKeywords.join(' ／ ')}</p></details><details><summary>English search terms ({enKeywords.length} terms)</summary><p lang="en">{enKeywords.join(' · ')}</p></details></section>
      <section className="booking"><p>RESERVATION</p><h2>下北沢で、九州の味を。</h2><div className="actions"><External className="primary light" href={reserve}>空席を確認する</External><a className="secondary light" href="tel:0368040773">03-6804-0773</a></div></section>
    </main>
    <footer><a className="brand" href="#top"><b>酒場たいよう</b><span>下北沢</span></a><p>東京都世田谷区代沢5-32-3 アクア下北 1F<br/><a href="tel:0368040773">03-6804-0773</a></p><p>Sakaba Taiyo<br/>Kyushu Izakaya in Shimokitazawa</p></footer>
  </>;
}
