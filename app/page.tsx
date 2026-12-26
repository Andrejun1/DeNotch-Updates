import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { HeroSlider } from '@/components/hero-slider';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { SupportButton } from '@/components/support-button';
import { formatBytes, formatReleaseDate, getInstallerAsset, getReleaseData, getTotalDownloads } from '@/lib/github';
import hero1 from './src/image1.webp';
import hero2 from './src/image2.webp';
import music from './src/music player.webp';
import lyrics from './src/Large Lyrics Music.webp';
import smart from './src/smart answers calculation and kurs.webp';
import ask from './src/Denotch Ask.webp';
import answer from './src/Answer.webp';
import ocr from './src/OCR.webp';
import translate from './src/Translate.webp';
import todo from './src/Todo.webp';
import widget from './src/Widget.webp';
import prayer from './src/prayer.webp';

type Feature = { tag: string; title: string; text: string; image: StaticImageData };

const features: Feature[] = [
  { tag: 'Music', title: 'Your music, one glance away', text: 'Play, pause and skip from the notch without leaving what you are doing.', image: music },
  { tag: 'Lyrics', title: 'Big, clear lyrics', text: 'Follow every line in a large lyrics view while the song plays.', image: lyrics },
  { tag: 'Smart answers', title: 'Calculate and convert instantly', text: 'Type a sum or a currency amount and get the result right in the search bar.', image: smart },
  { tag: 'Ask', title: 'Ask DeNotch', text: 'Type a question from the notch instead of opening another window.', image: ask },
  { tag: 'Answers', title: 'Answers in place', text: 'Read the reply right where you asked, then get back to work.', image: answer },
  { tag: 'OCR', title: 'Grab text from your screen', text: 'Turn text inside an image into text you can copy.', image: ocr },
  { tag: 'Translate', title: 'Translate on the spot', text: 'Switch languages without copying text into a browser tab.', image: translate },
  { tag: 'Todo', title: 'Keep the next task in view', text: 'Write down tasks and check them off from the top of your screen.', image: todo },
  { tag: 'Widgets', title: 'Useful widgets', text: 'Put the information you check often within easy reach.', image: widget },
  { tag: 'Prayer', title: 'Prayer times', text: 'See the prayer schedule without reaching for your phone.', image: prayer },
];

export const dynamic = 'force-dynamic';

export default async function Home() {
  const { releases, error } = await getReleaseData();
  const latest = releases[0] ?? null;
  const installer = getInstallerAsset(latest);
  const totalDownloads = getTotalDownloads(releases);

  const downloadButton = installer ? (
    <a href={installer.downloadUrl} className="cta"><Download size={18} /> Download for Windows</a>
  ) : (
    <Link href="/download" className="cta">View download options <ArrowRight size={18} /></Link>
  );

  return (
    <div className="min-h-screen overflow-hidden">
      <SiteHeader />
      <main>
        <section className="home-hero">
          <div className="aurora" aria-hidden="true" />
          <div className="shell relative flex flex-col items-center text-center">
            <HeroSlider images={[hero1, hero2]} />
            <h1 className="home-title rise">Your Windows, <span>Reimagined.</span></h1>
            <p className="section-copy rise mt-6">Music, search, translation and your daily tasks in one smart notch at the top of your screen.</p>
            <div className="rise mt-9 flex flex-wrap justify-center gap-3">
              {downloadButton}
              <Link href="#features" className="button button-quiet">See the features</Link>
              <SupportButton />
            </div>
            <dl className="stats rise">
              {!error && latest ? <div><dt>Downloads</dt><dd>{totalDownloads.toLocaleString('en-US')}</dd></div> : null}
              <div><dt>Latest version</dt><dd>{latest ? latest.tagName : 'Unavailable'}</dd></div>
              <div><dt>Platform</dt><dd>Windows x64</dd></div>
            </dl>
          </div>
        </section>

        <section id="features" className="shell py-24 lg:py-32">
          <div className="reveal mb-14 text-center">
            <p className="eyebrow">Features</p>
            <h2 className="section-title mx-auto mt-5">Everything you reach for, up top.</h2>
          </div>
          <div className="gallery">
            {features.map((feature) => (
              <article key={feature.tag} className="card reveal">
                <div className="card-media">
                  <Image src={feature.image} alt={feature.title} sizes="(max-width: 768px) 100vw, 590px" />
                </div>
                <div className="p-7">
                  <p className="eyebrow">{feature.tag}</p>
                  <h3>{feature.title}</h3>
                  <p className="card-text">{feature.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="shell pb-24 lg:pb-32">
          <div className="final reveal">
            <h2 className="section-title mx-auto">Ready to upgrade your desktop?</h2>
            {latest && installer ? (
              <p className="section-copy mx-auto mt-6">{latest.tagName} {'\u00b7'} {formatReleaseDate(latest.publishedAt)} {'\u00b7'} {formatBytes(installer.size)}{error ? '' : ` \u00b7 ${totalDownloads.toLocaleString('en-US')} downloads`}</p>
            ) : (
              <p className="section-copy mx-auto mt-6">The latest release could not be loaded. Open the download page to try again.</p>
            )}
            <div className="mt-9 flex flex-wrap justify-center gap-3">{downloadButton}<SupportButton /></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
