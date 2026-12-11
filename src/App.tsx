import { useEffect, useState } from 'react';
import { attractions, prefectures } from './lib/geo';
import { REGION_ORDER, regionOfSpot } from './lib/regions';
import type { RegionTab } from './lib/regions';
import { JapanMap } from './components/JapanMap';
import { IllustrationScene } from './components/Illustration';
import { WeatherIcon } from './components/WeatherEffects';
import { UI, LOCALES_ORDER, THEME_I18N, detectLocale, localizedCategory, localizedRegion } from './i18n/dict';
import type { UIStrings } from './i18n/dict';
import type { Locale } from './data/types';
import { localizedDescription, localizedName, localizedTags } from './data/types';
import { fetchAllWeather, weatherByPrefecture } from './lib/weather';
import type { Condition, SpotWeather } from './lib/weather';
import themes from './data/themes.json';

const prefOf = (code: number) => prefectures.find((p) => p.code === code);

function condLabel(t: UIStrings, c: Condition): string {
  return c === 'clear' ? t.condClear : c === 'partly' ? t.condPartly : c === 'cloudy' ? t.condCloudy
  : c === 'fog' ? t.condFog : c === 'rain' ? t.condRain : c === 'snow' ? t.condSnow : t.condThunder;
}

/* 手机端「详情」按钮文案（桌面端不显示该按钮） */
const DETAIL_BTN: Record<Locale, string> = { zh: '详情', en: 'Details', ja: '詳細' };

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focusNonce, setFocusNonce] = useState(0);
  const [locale, setLocale] = useState<Locale>(() => detectLocale());
  const [weatherById, setWeatherById] = useState<Record<string, SpotWeather>>({});
  const [effectsOn, setEffectsOn] = useState(true);
  const [activeRegion, setActiveRegion] = useState<RegionTab>('all');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const t = UI[locale];
  const selected = attractions.find((a) => a.id === selectedId) ?? null;
  const selectedWeather = selected ? weatherById[selected.id] : undefined;
  const visibleSpots =
    activeRegion === 'all'
      ? attractions
      : attractions.filter((a) => regionOfSpot(a) === activeRegion);

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : locale;
    try {
      localStorage.setItem('atlas-lang', locale);
    } catch {
      /* ignore */
    }
  }, [locale]);

  useEffect(() => {
    let alive = true;
    fetchAllWeather(attractions)
      .then((w) => {
        if (alive) setWeatherById(w);
      })
      .catch(() => {
        /* fetchAllWeather 内部已回退，一般不会抛错 */
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  const focusSpot = (id: string) => {
    setSelectedId(id);
    setFocusNonce((n) => n + 1);
  };

  /* 详情卡内容：桌面端显示在右侧栏顶部；手机端通过底部抽屉显示 */
  const detailCard = selected ? (
    <article className="detail-card">
      <button
        type="button"
        className="close-btn"
        onClick={() => {
          setSelectedId(null);
          setDrawerOpen(false);
        }}
        aria-label={t.closeLabel}
      >
        ×
      </button>
      <svg viewBox="-46 -62 92 70" className="detail-illus" aria-hidden>
        <IllustrationScene kind={selected.illustration} />
      </svg>
      <p className="detail-cat">
        {localizedCategory(selected.category, locale)} ·{' '}
        {prefOf(selected.prefectureCode)?.name}
        {prefOf(selected.prefectureCode) && (
          <span className="detail-region">
            （{localizedRegion(prefOf(selected.prefectureCode)!.region, locale)}）
          </span>
        )}
      </p>
      <h2>
        {localizedName(selected, locale)}
        <span className="ja">{selected.nameJa}</span>
        <span className="en-sm">{selected.nameEn}</span>
      </h2>
      <p className="detail-desc">{localizedDescription(selected, locale)}</p>
      <ul className="tags">
        {localizedTags(selected, locale).map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      {selectedWeather ? (
        <div className="detail-weather">
          <WeatherIcon condition={selectedWeather.condition} size={26} />
          <span className="detail-weather-main">
            {condLabel(t, selectedWeather.condition)} {selectedWeather.tempC}°C
          </span>
          <span className="detail-weather-meta">
            <span className="wind-arrow" style={{ transform: `rotate(${selectedWeather.windDir ?? 270}deg)` }} aria-hidden>
              ↑
            </span>
            {t.wind} {selectedWeather.windKmh} km/h ·{' '}
            {selectedWeather.source === 'live' ? t.sourceLive : t.sourceDemo}
          </span>
        </div>
      ) : (
        <div className="detail-weather detail-weather-empty">{t.weatherUnavailable}</div>
      )}
      <p className="coords">
        {selected.latitude.toFixed(2)}°N, {selected.longitude.toFixed(2)}°E
      </p>
      <div className="detail-actions">
        <button type="button" className="primary-btn" onClick={() => focusSpot(selected.id)}>
          {t.locateBtn}
        </button>
        <button type="button" className="ghost-btn" disabled title={t.level2Title}>
          {t.level2Btn}
        </button>
      </div>
    </article>
  ) : (
    <article className="intro-card">
      <h2>{t.introTitle}</h2>
      <p>{t.introBody}</p>
      <ul className="legend">
        <li>
          <span className="dot dot1" /> {t.legend1}
        </li>
        <li>
          <span className="dot dot2" /> {t.legend2}
        </li>
        <li>
          <span className="dot dot3" /> {t.legend3}
        </li>
      </ul>
    </article>
  );

  return (
    <div className="app">
      <header className="topbar">
        <div>
          <h1>
            {t.appTitle}
            <span className="en">{t.appEn}</span>
          </h1>
          <p className="subtitle">{t.subtitle}</p>
        </div>
        <div className="topbar-right">
          <span className="theme-chip">
            {t.themeLabel}：{THEME_I18N[themes[0]?.id ?? 'scenic']?.[locale] ?? themes[0]?.name}
          </span>
          <div className="lang-switch" role="group" aria-label="Language">
            {LOCALES_ORDER.map((loc) => (
              <button
                key={loc}
                type="button"
                data-locale={loc}
                className={loc === locale ? 'lang-btn active' : 'lang-btn'}
                aria-pressed={loc === locale}
                onClick={() => setLocale(loc)}
              >
                {loc === 'zh' ? '中文' : loc === 'en' ? 'EN' : '日本語'}
              </button>
            ))}
          </div>
          <span className="hint">{t.hint}</span>
        </div>
      </header>

      <main className="layout">
        <section className="map-panel" aria-label={t.sideLabel}>
          <JapanMap
            selectedId={selectedId}
            focusNonce={focusNonce}
            onSelect={setSelectedId}
            locale={locale}
            t={t}
            weatherById={weatherById}
            weatherByPref={weatherByPrefecture(attractions, weatherById)}
            effectsOn={effectsOn}
            onToggleEffects={() => setEffectsOn((v) => !v)}
          />
        </section>

        <aside className="side">
          {detailCard}

          <nav className="spot-list" aria-label={t.navSpots}>
            <div className="list-head">
            <div className="region-tabs" role="tablist" aria-label={t.regionTabsLabel}>
              {(['all', ...REGION_ORDER] as RegionTab[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  role="tab"
                  data-region={r}
                  className={activeRegion === r ? 'region-tab active' : 'region-tab'}
                  aria-selected={activeRegion === r}
                  onClick={() => setActiveRegion(r)}
                >
                  {r === 'all' ? t.regionAll : localizedRegion(r, locale)}
                </button>
              ))}
            </div>
            <div className="mobile-detail-bar">
              {selected ? (
                <>
                  <span className="mobile-detail-name">{localizedName(selected, locale)}</span>
                  <button
                    type="button"
                    className="mobile-detail-btn"
                    onClick={() => setDrawerOpen(true)}
                  >
                    {DETAIL_BTN[locale]}
                  </button>
                </>
              ) : (
                <span className="mobile-detail-name mobile-detail-empty">{t.introTitle}</span>
              )}
            </div>
            </div>
            <h3>
              {t.spotListTitle}（{visibleSpots.length}）
            </h3>
            {visibleSpots.map((a) => {
              const w = weatherById[a.id];
              return (
                <button
                  key={a.id}
                  type="button"
                  className={a.id === selectedId ? 'spot-item active' : 'spot-item'}
                  onClick={() => focusSpot(a.id)}
                >
                  <span className="spot-item-head">
                    <span className="spot-item-name">
                      {localizedName(a, locale)} <small>{a.nameJa}</small>
                    </span>
                    {w && (
                      <span className="spot-weather-chip" title={`${condLabel(t, w.condition)} ${w.tempC}°C`}>
                        <WeatherIcon condition={w.condition} size={15} />
                        {w.tempC}°
                      </span>
                    )}
                  </span>
                  <span className="spot-item-meta">
                    {prefOf(a.prefectureCode)?.name} · {localizedCategory(a.category, locale)}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>
      </main>

      {selected && drawerOpen && (
        <div
          className="drawer-backdrop"
          role="presentation"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="detail-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={localizedName(selected, locale)}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-handle" aria-hidden />
            {detailCard}
          </div>
        </div>
      )}

      <footer className="credits">{t.credits}</footer>
    </div>
  );
}
