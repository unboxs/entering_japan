import { useEffect, useRef, useState } from 'react';
import { attractions, prefectures } from './lib/geo';
import { REGION_ORDER, regionOfSpot } from './lib/regions';
import type { RegionTab } from './lib/regions';
import { JapanMap } from './components/JapanMap';
import { IllustrationScene } from './components/Illustration';
import { WeatherIcon } from './components/WeatherEffects';
import { UI, LOCALES_ORDER, LOCALE_NAMES, THEME_I18N, detectLocale, localizedCategory, localizedRegion, LANG_SELECT_LABEL, DETAIL_BTN_I18N, LOCALE_BCP47 } from './i18n/dict';
import type { UIStrings } from './i18n/dict';
import type { Locale } from './data/types';
import { localizedDescription, localizedName, localizedTags, localizedHighlights, localizedField } from './data/types';
import { localizedRegionIntro } from './lib/regionIntro';
import { fetchAllWeather, weatherByPrefecture } from './lib/weather';
import type { Condition, SpotWeather } from './lib/weather';
import themes from './data/themes.json';

export type TempUnit = 'C' | 'F';
const prefOf = (code: number) => prefectures.find((p) => p.code === code);

const META_LABELS: Record<string, { bestSeason: string; access: string }> = {
  zh: { bestSeason: '最佳季节：', access: '交通方式：' },
  en: { bestSeason: 'Best season: ', access: 'Access: ' },
  ja: { bestSeason: 'ベストシーズン：', access: 'アクセス：' },
};

/** 华氏度国家/地区（浏览器系统信息 → 默认温度制式） */
const FAHRENHEIT_REGIONS = new Set([
  'US', 'BS', 'BZ', 'KY', 'PW', 'FM', 'MH', 'LR', 'MM',
]);

/** 根据浏览器语言（含地区后缀）推断默认温度制式 */
export function detectTempUnit(): TempUnit {
  const langs = [navigator.language, ...(navigator.languages ?? [])]
    .map((l) => (l || '').toUpperCase())
    .filter(Boolean);
  for (const lang of langs) {
    const region = lang.split('-').pop() ?? '';
    if (FAHRENHEIT_REGIONS.has(region)) return 'F';
  }
  return 'C';
}

/** 摄氏 → 华氏 */
export const cToF = (c: number) => Math.round((c * 9) / 5 + 32);

function condLabel(t: UIStrings, c: Condition): string {
  return c === 'clear' ? t.condClear : c === 'partly' ? t.condPartly : c === 'cloudy' ? t.condCloudy
  : c === 'fog' ? t.condFog : c === 'rain' ? t.condRain : c === 'snow' ? t.condSnow : t.condThunder;
}

/* SEO：各语言的基础标题与描述（选中景区时动态拼接，见下方 useEffect） */
const BASE_TITLE: Record<Locale, string> = {
  zh: '日本插画旅行图鉴 · Japan Illustrated Atlas',
  en: 'Japan Illustrated Atlas · 日本插画旅行图鉴',
  ja: '日本イラスト旅行図鑑 · Japan Illustrated Atlas',
  de: 'Illustrierter Japan-Atlas · Japan Illustrated Atlas',
  fr: 'Atlas illustré du Japon · Japan Illustrated Atlas',
  es: 'Atlas ilustrado de Japón · Japan Illustrated Atlas',
  pt: 'Atlas ilustrado do Japão · Japan Illustrated Atlas',
  ar: 'أطلس اليابان المصوّر · Japan Illustrated Atlas',
  ko: '일러스트 일본 여행 지도 · Japan Illustrated Atlas',
  it: 'Atlante illustrato del Giappone · Japan Illustrated Atlas',
  ru: 'Иллюстрированный атлас Японии · Japan Illustrated Atlas',
  th: 'แอตลาสท่องเที่ยวญี่ปุ่นภาพประกอบ · Japan Illustrated Atlas',
};
const BASE_DESC: Record<Locale, string> = {
  zh: '以日本 47 都道府县真实轮廓为底图的插画式旅行图鉴：31 处代表性景区按真实经纬度定位，缩放地图逐步发现富良野、富士山、京都、白川乡、那霸等地，附实时天气与主要机场位置。',
  en: 'An illustrated atlas of Japan built on the real outlines of all 47 prefectures: 31 signature spots placed at true coordinates, live weather, and major airports on the map.',
  ja: '47都道府県の実際の輪郭をベースにしたイラスト旅行図鑑。31の代表的な観光地を実緯度経度で配置し、リアルタイム天気や主要空港も地図上で確認できます。',
  de: 'Ein illustrierter Reiseatlas Japans auf den echten Umrissen aller 47 Präfekturen: 31 markante Orte an echten Koordinaten, mit Live-Wetter und wichtigsten Flughäfen.',
  fr: 'Un atlas illustré du Japon sur les contours réels des 47 préfectures : 31 sites emblématiques positionnés par vraies coordonnées, météo en direct et principaux aéroports.',
  es: 'Un atlas ilustrado de Japón sobre los contornos reales de las 47 prefecturas: 31 lugares emblemáticos en coordenadas reales, con tiempo en vivo y principales aeropuertos.',
  pt: 'Um atlas ilustrado do Japão sobre os contornos reais das 47 prefeituras: 31 lugares marcantes em coordenadas reais, com clima ao vivo e principais aeroportos.',
  ar: 'أطلس مصوّر لليابان مبني على الحدود الحقيقية للمحافظات الـ47: 31 موقعًا بارزًا بإحداثيات حقيقية، مع طقس مباشر وأهم المطارات على الخريطة.',
  ko: '47개 도도부현의 실제 윤곽을 기반으로 한 일러스트 여행 지도: 31곳의 대표 명소를 실제 좌표에 배치하고 실시간 날씨와 주요 공항을 함께 제공합니다.',
  it: 'Un atlante illustrato del Giappone sui contorni reali delle 47 prefetture: 31 luoghi simbolo in coordinate reali, con meteo in tempo reale e principali aeroporti.',
  ru: 'Иллюстрированный атлас Японии на реальных контурах всех 47 префектур: 31 знаковое место по настоящим координатам, живая погода и основные аэропорты.',
  th: 'แอตลาสท่องเที่ยวญี่ปุ่นภาพประกอบบนขอบเขตจริงของ 47 จังหวัด: 31 แหล่งเด่นวางตามพิกัดจริง พร้อมสภาพอากาศสดและสนามบินหลักบนแผนที่',
};

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focusNonce, setFocusNonce] = useState(0);
  const [locale, setLocale] = useState<Locale>(() => detectLocale());
  const [tempUnit, setTempUnit] = useState<TempUnit>(() => detectTempUnit());
  const [weatherById, setWeatherById] = useState<Record<string, SpotWeather>>({});
  /* Suggestion 12：系统开启「减少动态效果」时，天气特效默认关闭 */
  const [effectsOn, setEffectsOn] = useState<boolean>(
    () =>
      typeof window === 'undefined' ||
      !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );
  const [activeRegion, setActiveRegion] = useState<RegionTab>('all');
  const [drawerOpen, setDrawerOpen] = useState(false);
  /* Suggestion 31：抽屉焦点圈定 */
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const [airportsOn, setAirportsOn] = useState(true);

  const t = UI[locale];
  /** 按当前制式格式化温度（含单位） */
  const fmtTemp = (c: number) => (tempUnit === 'C' ? `${c}°C` : `${cToF(c)}°F`);
  const fmtTempShort = (c: number) => (tempUnit === 'C' ? `${c}°` : `${cToF(c)}°`);

  const selected = attractions.find((a) => a.id === selectedId) ?? null;
  const selectedWeather = selected ? weatherById[selected.id] : undefined;
  const visibleSpots =
    activeRegion === 'all'
      ? attractions
      : attractions.filter((a) => regionOfSpot(a) === activeRegion);

  useEffect(() => {
    document.documentElement.lang = LOCALE_BCP47[locale];
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('atlas-lang', locale);
    } catch {
      /* ignore */
    }
  }, [locale]);

  /* SEO：语言或选中景区变化时同步 document.title 与 meta description */
  useEffect(() => {
    const spot = selectedId ? attractions.find((a) => a.id === selectedId) : null;
    document.title = spot
      ? `${localizedName(spot, locale)}｜${BASE_TITLE[locale]}`
      : BASE_TITLE[locale];
    const desc = spot
      ? `${localizedName(spot, locale)}（${spot.nameJa}）— ${localizedDescription(spot, locale).slice(0, 70)}…｜${BASE_TITLE[locale]}`
      : BASE_DESC[locale];
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', desc);
  }, [locale, selectedId]);

  /* 深链：载入时读取 #spot=<id>；选中变化时以 replaceState 同步（不产生历史记录） */
  useEffect(() => {
    const m = /[#&]spot=([A-Za-z0-9_-]+)/.exec(window.location.hash);
    if (m && attractions.some((a) => a.id === m[1])) setSelectedId(m[1]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const hash = selectedId ? `#spot=${selectedId}` : '';
    if (window.location.hash !== hash) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}${hash}`,
      );
    }
  }, [selectedId]);

  /* Suggestion 4 / 52：监听 hashchange，支持前进/后退与外部 #spot= 深链 */
  useEffect(() => {
    const onHashChange = () => {
      const m = /[#&]spot=([A-Za-z0-9_-]+)/.exec(window.location.hash);
      if (m && attractions.some((a) => a.id === m[1])) setSelectedId(m[1]);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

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

  /* Suggestion 31：抽屉焦点圈定 —— 打开时聚焦关闭按钮、Tab 循环、锁定背景滚动，关闭时恢复焦点 */
  useEffect(() => {
    if (!drawerOpen) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    drawerCloseRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const drawer = document.querySelector('.detail-drawer');
      if (!drawer) return;
      const focusables = Array.from(
        drawer.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), select, input, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      lastFocusedRef.current?.focus?.();
    };
  }, [drawerOpen]);

  const focusSpot = (id: string) => {
    setSelectedId(id);
    setFocusNonce((n) => n + 1);
  };

  /* 地图上点击景区时，下方分区 tab 跟随切换到该景区所属分区 */
  const handleMapSelect = (id: string | null) => {
    setSelectedId(id);
    if (id) {
      const spot = attractions.find((a) => a.id === id);
      const region = spot ? regionOfSpot(spot) : undefined;
      if (region) setActiveRegion(region as RegionTab);
    }
  };

  /* Suggestion 1 / 3 / 53：切换语言时以 replaceState 写入 ?lang=，并保留 #spot= 深链 */
  const changeLocale = (loc: Locale) => {
    setLocale(loc);
    const params = new URLSearchParams(window.location.search);
    params.set('lang', loc);
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}?${params.toString()}${window.location.hash}`,
    );
  };

  /* 详情卡内容：桌面端显示在右侧栏顶部；手机端通过底部抽屉显示 */
  const detailCard = selected ? (
    <article className="detail-card">
      <button
        type="button"
        ref={drawerCloseRef}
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
        <span className="ja" lang="ja">{selected.nameJa}</span>
        <span className="en-sm" lang="en">{selected.nameEn}</span>
      </h2>
      <p className="detail-desc">{localizedDescription(selected, locale)}</p>
      {localizedHighlights(selected, locale).length > 0 && (
        <ul className="detail-highlights">
          {localizedHighlights(selected, locale).map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      {localizedField(selected, locale, 'bestSeason') && (
        <p className="detail-meta">
          <strong>{META_LABELS[locale]?.bestSeason ?? META_LABELS.en.bestSeason}</strong>
          {localizedField(selected, locale, 'bestSeason')}
        </p>
      )}
      {localizedField(selected, locale, 'access') && (
        <p className="detail-meta">
          <strong>{META_LABELS[locale]?.access ?? META_LABELS.en.access}</strong>
          {localizedField(selected, locale, 'access')}
        </p>
      )}
      <ul className="tags">
        {localizedTags(selected, locale).map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      {selectedWeather ? (
        <div className="detail-weather">
          <WeatherIcon condition={selectedWeather.condition} size={26} />
          <span className="detail-weather-main">
            {condLabel(t, selectedWeather.condition)} {fmtTemp(selectedWeather.tempC)}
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
          <select
            className="lang-select"
            value={locale}
            onChange={(e) => changeLocale(e.target.value as Locale)}
            aria-label={LANG_SELECT_LABEL[locale]}
          >
            {LOCALES_ORDER.map((loc) => (
              <option key={loc} value={loc}>
                {LOCALE_NAMES[loc]}
              </option>
            ))}
          </select>
          <span className="hint">{t.hint}</span>
        </div>
      </header>

      <main className="layout">
        <section className="map-panel" aria-label={t.sideLabel}>
          <JapanMap
            selectedId={selectedId}
            focusNonce={focusNonce}
            onSelect={handleMapSelect}
            locale={locale}
            t={t}
            weatherById={weatherById}
            weatherByPref={weatherByPrefecture(attractions, weatherById)}
            effectsOn={effectsOn}
            onToggleEffects={() => setEffectsOn((v) => !v)}
            tempUnit={tempUnit}
            onToggleTempUnit={() => setTempUnit((u) => (u === 'C' ? 'F' : 'C'))}
            airportsOn={airportsOn}
            onToggleAirports={() => setAirportsOn((v) => !v)}
            activeRegion={activeRegion}
          />
        </section>

        <aside className="side">
          {/* Suggestion 37：手机端抽屉打开时不再重复渲染侧栏详情卡 */}
          {!drawerOpen && detailCard}

          <nav className="spot-list" aria-label={t.navSpots}>
            <div className="list-head">
            <div className="region-tabs" role="tablist" aria-label={t.regionTabsLabel}>
              {(['all', ...REGION_ORDER] as RegionTab[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  role="tab"
                  id={`region-tab-${r}`}
                  data-region={r}
                  className={activeRegion === r ? 'region-tab active' : 'region-tab'}
                  aria-selected={activeRegion === r}
                  aria-controls="spot-panel"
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
                    {DETAIL_BTN_I18N[locale]}
                  </button>
                </>
              ) : (
                <span className="mobile-detail-name mobile-detail-empty">{t.introTitle}</span>
              )}
            </div>
            </div>
            <div
              id="spot-panel"
              role="tabpanel"
              aria-labelledby={`region-tab-${activeRegion}`}
            >
            <p className="region-intro">
              {activeRegion === 'all'
                ? t.introBody
                : localizedRegionIntro(activeRegion, locale)}
            </p>
            <h3>
              {t.spotListTitle}（{visibleSpots.length}）
            </h3>
            {visibleSpots.map((a) => {
              const w = weatherById[a.id];
              return (
                <a
                  key={a.id}
                  href={`#spot=${a.id}`}
                  className={a.id === selectedId ? 'spot-item active' : 'spot-item'}
                  onClick={(e) => {
                    e.preventDefault();
                    focusSpot(a.id);
                  }}
                >
                  <span className="spot-item-head">
                    <span className="spot-item-name">
                      {localizedName(a, locale)} <small>{a.nameJa}</small>
                    </span>
                    {w && (
                      <span className="spot-weather-chip" title={`${condLabel(t, w.condition)} ${fmtTemp(w.tempC)}`}>
                        <WeatherIcon condition={w.condition} size={15} />
                        {fmtTempShort(w.tempC)}
                      </span>
                    )}
                  </span>
                  <span className="spot-item-meta">
                    {prefOf(a.prefectureCode)?.name} · {localizedCategory(a.category, locale)}
                  </span>
                </a>
              );
            })}
            </div>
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
