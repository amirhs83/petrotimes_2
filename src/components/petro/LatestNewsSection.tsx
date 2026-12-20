import type { Article } from '@/lib/content';
import { LatestNewsTabs } from './LatestNewsTabs';
import '@/app/ln-latest-news.css';

/**
 * LATEST NEWS — ln- scoped, surgical copy of the legacy «مهمترین عناوین روز»
 * section (client-approved reconstruction from the 393px reference raster),
 * appended as the LAST content section of the homepage, immediately before
 * the footer.
 *
 * Exactly three intentional deviations from the reference raster (client
 * brief §2): the title box reads "Latest News" (English, isolated LTR span),
 * the header bar background is pure #000000, and the row diamonds are pure
 * #000000. The red «جدید» badges that sat on top of the tabs in the early
 * reference were later REMOVED entirely (client request). Everything else —
 * bar/box geometry, black tab boxes, alternating white/#EAEAEA rows,
 * typography, spacing — reproduces the measured raster (see
 * ln-latest-news.css header comment).
 *
 * Data: fed from the SAME homepage content layer as the rest of the page
 * (hero group = the day's most important headlines); no hardcoded text and
 * no content-layer changes. Rows are real links to the live posts.
 *
 * Isolation: every class is ln- prefixed and every CSS selector is scoped
 * under .ln-latest-news; there are NO ids. The ONLY JavaScript is a single
 * delegated click-guard inside the tabs nav (LatestNewsTabs.tsx, container-
 * scoped preventDefault so the inert «#» links do nothing at all — client
 * decision) — it cannot interact with any site script. Removing this
 * component + its CSS file + the two added lines in (public)/page.tsx
 * restores the page byte-for-byte (rollback).
 */
export function LatestNewsSection({ articles }: { articles: Article[] }) {
  const rows = articles.slice(0, 12);
  if (rows.length === 0) return null;

  return (
    <section className="ln-latest-news" aria-label="Latest News">
      <div className="pt-container">
        <div className="ln-inner">
          <header className="ln-head">
            <h2 className="ln-title-box">
              <span className="ln-title-text" dir="ltr">Latest News</span>
            </h2>
            <LatestNewsTabs>
              <a className="ln-tab" href="#">قیمت چند؟</a>
              <a className="ln-tab" href="#">فوتبال</a>
              <a className="ln-tab" href="#">خواندنی‌ها</a>
            </LatestNewsTabs>
          </header>
          <ul className="ln-list">
            {rows.map((a) => (
              <li className="ln-row" key={a.url}>
                <a className="ln-row-link" href={a.url}>
                  <span className="ln-diamond" aria-hidden="true" />
                  <span className="ln-row-text">{a.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
