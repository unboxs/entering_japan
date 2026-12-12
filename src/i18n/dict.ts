import type { Locale } from '../data/types';

export type { Locale };

export interface UIStrings {
  appTitle: string;
  appEn: string;
  subtitle: string;
  hint: string;
  themeLabel: string;
  introTitle: string;
  introBody: string;
  legend1: string;
  legend2: string;
  legend3: string;
  spotListTitle: string;
  regionAll: string;
  regionTabsLabel: string;
  locateBtn: string;
  level2Btn: string;
  level2Title: string;
  closeLabel: string;
  clickToOpen: string;
  fullMap: string;
  zoomIn: string;
  zoomOut: string;
  resetView: string;
  mapLabel: string;
  credits: string;
  weatherWindow: string;
  wind: string;
  sourceLive: string;
  sourceDemo: string;
  effectsOn: string;
  effectsOff: string;
  effectsToggleLabel: string;
  tempUnitLabel: string;
  weatherUnavailable: string;
  navSpots: string;
  sideLabel: string;
  condClear: string;
  condPartly: string;
  condCloudy: string;
  condFog: string;
  condRain: string;
  condSnow: string;
  condThunder: string;
  showAirports: string;
  hideAirports: string;
  airportBadge: string;
  airportClose: string;
}

const zh: UIStrings = {
  appTitle: '日本插画旅行图鉴',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: '第一层 · 47 都道府县大景区 —— 像翻画册一样，慢慢发现日本',
  hint: '拖动平移 · 滚轮 / 双指缩放 · 点击插画查看',
  themeLabel: '主题',
  introTitle: '从全图开始探索',
  introBody: '放大地图，更多景观插画与名称会逐渐出现；点击任意插画即可定位到该区域。天气特效会随当前区域实时变化。',
  legend1: '全国概览：代表性插画',
  legend2: '放大后：更多区域与名称',
  legend3: '深度放大：小景区逐一现身',
  spotListTitle: '代表性旅游区域',
  regionAll: '全部',
  regionTabsLabel: '按地理分区筛选',
  locateBtn: '在地图上定位',
  level2Btn: '进入小景区（第二层 · 规划中）',
  level2Title: '第二层小景区地图尚未开发',
  closeLabel: '关闭详情',
  clickToOpen: '点击插画放大查看详情',
  fullMap: '全图',
  zoomIn: '放大',
  zoomOut: '缩小',
  resetView: '回到全图',
  mapLabel: '日本地图（第一层景区）',
  credits: '地图底图：miruky/nihonmap（Natural Earth 数据，MIT）· 景观插画：本项目统一风格原创矢量 · 景区位置由真实经纬度定位 · 天气：Open-Meteo',
  weatherWindow: '当前区域天气',
  wind: '风速',
  sourceLive: '实时天气',
  sourceDemo: '演示天气',
  effectsOn: '天气特效开',
  effectsOff: '天气特效关',
  effectsToggleLabel: '切换天气特效',
  tempUnitLabel: '切换摄氏 / 华氏温度',
  weatherUnavailable: '天气数据暂不可用',
  navSpots: '景区列表',
  sideLabel: '日本插画地图',
  condClear: '晴',
  condPartly: '多云',
  condCloudy: '阴',
  condFog: '雾',
  condRain: '雨',
  condSnow: '雪',
  condThunder: '雷雨',
  showAirports: '显示机场',
  hideAirports: '隐藏机场',
  airportBadge: '机场',
  airportClose: '关闭机场信息',
};

const en: UIStrings = {
  appTitle: 'Japan Illustrated Atlas',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: 'Layer 1 · Major scenic areas across the 47 prefectures — discover Japan like turning the pages of a picture book',
  hint: 'Drag to pan · Scroll or pinch to zoom · Click an illustration',
  themeLabel: 'Theme',
  introTitle: 'Start exploring the full map',
  introBody: 'Zoom in and more illustrations and place names appear; click any illustration to fly to that area. Weather effects follow the region you are viewing.',
  legend1: 'Overview: signature illustrations',
  legend2: 'Zoom in: more areas and names',
  legend3: 'Deep zoom: every little spot appears',
  spotListTitle: 'Scenic areas',
  regionAll: 'All',
  regionTabsLabel: 'Filter by region',
  locateBtn: 'Fly to this spot',
  level2Btn: 'Explore sub-areas (Layer 2 · planned)',
  level2Title: 'Layer 2 maps are not built yet',
  closeLabel: 'Close details',
  clickToOpen: 'Click the illustration to zoom in',
  fullMap: 'Full map',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  resetView: 'Reset to full map',
  mapLabel: 'Map of Japan (Layer 1 scenic areas)',
  credits: 'Base map: miruky/nihonmap (Natural Earth data, MIT) · Illustrations: original unified-style vectors · Spots positioned by real lat/lon · Weather: Open-Meteo',
  weatherWindow: 'Weather here',
  wind: 'Wind',
  sourceLive: 'Live weather',
  sourceDemo: 'Demo weather',
  effectsOn: 'Effects on',
  effectsOff: 'Effects off',
  effectsToggleLabel: 'Toggle weather effects',
  tempUnitLabel: 'Toggle Celsius / Fahrenheit',
  weatherUnavailable: 'Weather unavailable',
  navSpots: 'Scenic area list',
  sideLabel: 'Japan illustrated map',
  condClear: 'Clear',
  condPartly: 'Partly cloudy',
  condCloudy: 'Overcast',
  condFog: 'Fog',
  condRain: 'Rain',
  condSnow: 'Snow',
  condThunder: 'Thunderstorm',
  showAirports: 'Show airports',
  hideAirports: 'Hide airports',
  airportBadge: 'Airport',
  airportClose: 'Close airport info',
};

const ja: UIStrings = {
  appTitle: '日本イラスト旅行図鑑',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: '第一層 · 47都道府県の大観光地 —— 絵本をめくるように、日本を少しずつ見つけます',
  hint: 'ドラッグで移動 · ホイール/ピンチで拡大縮小 · イラストをクリック',
  themeLabel: 'テーマ',
  introTitle: '全体図から探索を始めましょう',
  introBody: '拡大すると、イラストや地名が少しずつ現れます。イラストをクリックするとその地域へ移動します。天気の演出は表示中の地域に連動します。',
  legend1: '全国概観：代表的なイラスト',
  legend2: '拡大後：地域と地名が増えます',
  legend3: '深く拡大：細かなスポットが出現します',
  spotListTitle: '代表的な観光エリア',
  regionAll: 'すべて',
  regionTabsLabel: '地方区分で絞り込む',
  locateBtn: 'この場所へ移動',
  level2Btn: '細部エリアへ（第二層 · 予定中）',
  level2Title: '第二層マップはまだ開発中です',
  closeLabel: '詳細を閉じる',
  clickToOpen: 'イラストをクリックして拡大',
  fullMap: '全図',
  zoomIn: '拡大',
  zoomOut: '縮小',
  resetView: '全図に戻る',
  mapLabel: '日本地図（第一層の観光地）',
  credits: 'ベースマップ：miruky/nihonmap（Natural Earth データ、MIT）· イラスト：統一スタイルのオリジナルベクター · スポットは実緯度経度で配置 · 天気：Open-Meteo',
  weatherWindow: '現在の地域の天気',
  wind: '風速',
  sourceLive: 'リアルタイム天気',
  sourceDemo: 'デモ天気',
  effectsOn: 'エフェクトON',
  effectsOff: 'エフェクトOFF',
  effectsToggleLabel: '天気エフェクトの切り替え',
  tempUnitLabel: '摂氏 / 華氏の切り替え',
  weatherUnavailable: '天気データなし',
  navSpots: '観光地リスト',
  sideLabel: '日本イラスト地図',
  condClear: '晴れ',
  condPartly: '曇りときどき晴れ',
  condCloudy: '曇り',
  condFog: '霧',
  condRain: '雨',
  condSnow: '雪',
  condThunder: '雷雨',
  showAirports: '空港を表示',
  hideAirports: '空港を非表示',
  airportBadge: '空港',
  airportClose: '空港情報を閉じる',
};

const de: UIStrings = {
  appTitle: 'Illustrierter Japan-Atlas',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: 'Ebene 1 · Große Landschaften in allen 47 Präfekturen — Japan entdecken wie beim Blättern in einem Bilderbuch',
  hint: 'Ziehen zum Verschieben · Scrollen oder Pinch zum Zoomen · Illustration anklicken',
  themeLabel: 'Thema',
  introTitle: 'Erkunde die Gesamtkarte',
  introBody: 'Zoom hinein und weitere Illustrationen und Ortsnamen erscheinen; klicke auf eine Illustration, um dorthin zu fliegen. Die Wettereffekte folgen der Region, die du gerade siehst.',
  legend1: 'Übersicht: repräsentative Illustrationen',
  legend2: 'Hineinzoomen: mehr Regionen und Namen',
  legend3: 'Tiefzoom: jeder kleine Ort erscheint',
  spotListTitle: 'Sehenswerte Regionen',
  regionAll: 'Alle',
  regionTabsLabel: 'Nach Region filtern',
  locateBtn: 'Zu diesem Ort fliegen',
  level2Btn: 'Teilregionen erkunden (Ebene 2 · geplant)',
  level2Title: 'Karten der Ebene 2 sind noch nicht verfügbar',
  closeLabel: 'Details schließen',
  clickToOpen: 'Illustration anklicken zum Zoomen',
  fullMap: 'Gesamtkarte',
  zoomIn: 'Vergrößern',
  zoomOut: 'Verkleinern',
  resetView: 'Zurück zur Gesamtkarte',
  mapLabel: 'Karte von Japan (Ebene 1)',
  credits: 'Basiskarte: miruky/nihonmap (Natural-Earth-Daten, MIT) · Illustrationen: eigene Vektoren im einheitlichen Stil · Orte an echten Koordinaten · Wetter: Open-Meteo',
  weatherWindow: 'Wetter hier',
  wind: 'Wind',
  sourceLive: 'Live-Wetter',
  sourceDemo: 'Demo-Wetter',
  effectsOn: 'Effekte an',
  effectsOff: 'Effekte aus',
  effectsToggleLabel: 'Wettereffekte umschalten',
  tempUnitLabel: 'Celsius / Fahrenheit umschalten',
  weatherUnavailable: 'Wetter nicht verfügbar',
  navSpots: 'Liste der Orte',
  sideLabel: 'Illustrierte Karte Japans',
  condClear: 'Klar',
  condPartly: 'Teils bewölkt',
  condCloudy: 'Bedeckt',
  condFog: 'Nebel',
  condRain: 'Regen',
  condSnow: 'Schnee',
  condThunder: 'Gewitter',
  showAirports: 'Flughäfen zeigen',
  hideAirports: 'Flughäfen ausblenden',
  airportBadge: 'Flughafen',
  airportClose: 'Flughafeninfo schließen',
};

const fr: UIStrings = {
  appTitle: 'Atlas illustré du Japon',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: 'Niveau 1 · Grands sites des 47 préfectures — découvrez le Japon comme en tournant les pages d’un livre d’images',
  hint: 'Glisser pour déplacer · Molette ou pincer pour zoomer · Cliquer une illustration',
  themeLabel: 'Thème',
  introTitle: 'Commencez avec la carte complète',
  introBody: 'Zoomez et d’autres illustrations et noms de lieux apparaissent ; cliquez sur une illustration pour vous y rendre. Les effets météo suivent la région affichée.',
  legend1: 'Vue d’ensemble : illustrations emblématiques',
  legend2: 'Zoom : plus de régions et de noms',
  legend3: 'Zoom avancé : chaque petit site apparaît',
  spotListTitle: 'Sites à découvrir',
  regionAll: 'Tous',
  regionTabsLabel: 'Filtrer par région',
  locateBtn: 'Aller à ce site',
  level2Btn: 'Explorer les sous-régions (niveau 2 · à venir)',
  level2Title: 'Les cartes du niveau 2 ne sont pas encore disponibles',
  closeLabel: 'Fermer les détails',
  clickToOpen: 'Cliquez l’illustration pour zoomer',
  fullMap: 'Carte complète',
  zoomIn: 'Zoom avant',
  zoomOut: 'Zoom arrière',
  resetView: 'Revenir à la carte complète',
  mapLabel: 'Carte du Japon (niveau 1)',
  credits: 'Fond de carte : miruky/nihonmap (données Natural Earth, MIT) · Illustrations : vecteurs originaux au style unifié · Sites positionnés par coordonnées réelles · Météo : Open-Meteo',
  weatherWindow: 'Météo ici',
  wind: 'Vent',
  sourceLive: 'Météo en direct',
  sourceDemo: 'Météo démo',
  effectsOn: 'Effets activés',
  effectsOff: 'Effets désactivés',
  effectsToggleLabel: 'Activer/désactiver les effets météo',
  tempUnitLabel: 'Basculer Celsius / Fahrenheit',
  weatherUnavailable: 'Météo indisponible',
  navSpots: 'Liste des sites',
  sideLabel: 'Carte illustrée du Japon',
  condClear: 'Ciel dégagé',
  condPartly: 'Partiellement nuageux',
  condCloudy: 'Couvert',
  condFog: 'Brouillard',
  condRain: 'Pluie',
  condSnow: 'Neige',
  condThunder: 'Orage',
  showAirports: 'Afficher les aéroports',
  hideAirports: 'Masquer les aéroports',
  airportBadge: 'Aéroport',
  airportClose: 'Fermer les infos aéroport',
};

const es: UIStrings = {
  appTitle: 'Atlas ilustrado de Japón',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: 'Nivel 1 · Grandes paisajes de las 47 prefecturas — descubre Japón como quien hojea un libro ilustrado',
  hint: 'Arrastra para mover · Rueda o pellizca para zoom · Haz clic en una ilustración',
  themeLabel: 'Tema',
  introTitle: 'Empieza explorando el mapa completo',
  introBody: 'Acércate y aparecerán más ilustraciones y nombres de lugares; haz clic en cualquier ilustración para volar hasta esa zona. Los efectos meteorológicos siguen la región que estás viendo.',
  legend1: 'Vista general: ilustraciones emblemáticas',
  legend2: 'Al acercarse: más zonas y nombres',
  legend3: 'Zoom profundo: aparece cada rincón',
  spotListTitle: 'Zonas de interés',
  regionAll: 'Todas',
  regionTabsLabel: 'Filtrar por región',
  locateBtn: 'Ir a este lugar',
  level2Btn: 'Explorar subzonas (nivel 2 · previsto)',
  level2Title: 'Los mapas del nivel 2 aún no están listos',
  closeLabel: 'Cerrar detalles',
  clickToOpen: 'Haz clic en la ilustración para acercarte',
  fullMap: 'Mapa completo',
  zoomIn: 'Acercar',
  zoomOut: 'Alejar',
  resetView: 'Volver al mapa completo',
  mapLabel: 'Mapa de Japón (nivel 1)',
  credits: 'Mapa base: miruky/nihonmap (datos Natural Earth, MIT) · Ilustraciones: vectores originales de estilo unificado · Lugares ubicados por coordenadas reales · Tiempo: Open-Meteo',
  weatherWindow: 'Tiempo aquí',
  wind: 'Viento',
  sourceLive: 'Tiempo en vivo',
  sourceDemo: 'Tiempo de demostración',
  effectsOn: 'Efectos activados',
  effectsOff: 'Efectos desactivados',
  effectsToggleLabel: 'Alternar efectos meteorológicos',
  tempUnitLabel: 'Alternar Celsius / Fahrenheit',
  weatherUnavailable: 'Tiempo no disponible',
  navSpots: 'Lista de lugares',
  sideLabel: 'Mapa ilustrado de Japón',
  condClear: 'Despejado',
  condPartly: 'Parcialmente nublado',
  condCloudy: 'Nublado',
  condFog: 'Niebla',
  condRain: 'Lluvia',
  condSnow: 'Nieve',
  condThunder: 'Tormenta',
  showAirports: 'Mostrar aeropuertos',
  hideAirports: 'Ocultar aeropuertos',
  airportBadge: 'Aeropuerto',
  airportClose: 'Cerrar información del aeropuerto',
};

const pt: UIStrings = {
  appTitle: 'Atlas ilustrado do Japão',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: 'Nível 1 · Grandes paisagens das 47 prefeituras — descubra o Japão como quem folheia um livro ilustrado',
  hint: 'Arraste para mover · Role ou belisque para dar zoom · Clique numa ilustração',
  themeLabel: 'Tema',
  introTitle: 'Comece explorando o mapa completo',
  introBody: 'Aproxime o zoom e mais ilustrações e nomes de lugares aparecem; clique em qualquer ilustração para voar até lá. Os efeitos de clima acompanham a região exibida.',
  legend1: 'Visão geral: ilustrações marcantes',
  legend2: 'Mais zoom: mais regiões e nomes',
  legend3: 'Zoom máximo: cada cantinho aparece',
  spotListTitle: 'Regiões imperdíveis',
  regionAll: 'Todas',
  regionTabsLabel: 'Filtrar por região',
  locateBtn: 'Voar até este lugar',
  level2Btn: 'Explorar sub-regiões (nível 2 · planejado)',
  level2Title: 'Os mapas do nível 2 ainda não estão prontos',
  closeLabel: 'Fechar detalhes',
  clickToOpen: 'Clique na ilustração para ampliar',
  fullMap: 'Mapa completo',
  zoomIn: 'Aproximar',
  zoomOut: 'Afastar',
  resetView: 'Voltar ao mapa completo',
  mapLabel: 'Mapa do Japão (nível 1)',
  credits: 'Mapa-base: miruky/nihonmap (dados Natural Earth, MIT) · Ilustrações: vetores originais em estilo unificado · Locais posicionados por coordenadas reais · Clima: Open-Meteo',
  weatherWindow: 'Clima aqui',
  wind: 'Vento',
  sourceLive: 'Clima ao vivo',
  sourceDemo: 'Clima de demonstração',
  effectsOn: 'Efeitos ligados',
  effectsOff: 'Efeitos desligados',
  effectsToggleLabel: 'Alternar efeitos de clima',
  tempUnitLabel: 'Alternar Celsius / Fahrenheit',
  weatherUnavailable: 'Clima indisponível',
  navSpots: 'Lista de lugares',
  sideLabel: 'Mapa ilustrado do Japão',
  condClear: 'Céu limpo',
  condPartly: 'Parcialmente nublado',
  condCloudy: 'Encoberto',
  condFog: 'Névoa',
  condRain: 'Chuva',
  condSnow: 'Neve',
  condThunder: 'Tempestade',
  showAirports: 'Mostrar aeroportos',
  hideAirports: 'Ocultar aeroportos',
  airportBadge: 'Aeroporto',
  airportClose: 'Fechar informações do aeroporto',
};

const ar: UIStrings = {
  appTitle: 'أطلس اليابان المصوّر',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: 'المستوى الأول · أبرز المعالم في المحافظات الـ47 — اكتشف اليابان كأنك تقلّب كتابًا مصوّرًا',
  hint: 'اسحب للتنقل · مرّر أو قرّب بإصبعين للتكبير · انقر على أي رسم',
  themeLabel: 'السمة',
  introTitle: 'ابدأ الاستكشاف من الخريطة الكاملة',
  introBody: 'كلما قرّبت تظهر رسوم وأسماء أماكن أكثر؛ انقر على أي رسم للانتقال إلى تلك المنطقة. وتتغيّر تأثيرات الطقس حسب المنطقة المعروضة.',
  legend1: 'نظرة عامة: رسوم تمثيلية',
  legend2: 'بالتكبير: مناطق وأسماء أكثر',
  legend3: 'تكبير عميق: يظهر كل موقع صغير',
  spotListTitle: 'أبرز المناطق السياحية',
  regionAll: 'الكل',
  regionTabsLabel: 'تصفية حسب المنطقة',
  locateBtn: 'الانتقال إلى هذا الموقع',
  level2Btn: 'استكشاف المناطق الفرعية (المستوى الثاني · قريبًا)',
  level2Title: 'خرائط المستوى الثاني لم تُنجز بعد',
  closeLabel: 'إغلاق التفاصيل',
  clickToOpen: 'انقر على الرسم للتكبير',
  fullMap: 'الخريطة الكاملة',
  zoomIn: 'تكبير',
  zoomOut: 'تصغير',
  resetView: 'العودة إلى الخريطة الكاملة',
  mapLabel: 'خريطة اليابان (المستوى الأول)',
  credits: 'الخريطة الأساسية: miruky/nihonmap (بيانات Natural Earth، MIT) · الرسوم: رسوم متجهية أصلية بأسلوب موحّد · المواقع موضوعة بإحداثيات حقيقية · الطقس: Open-Meteo',
  weatherWindow: 'الطقس هنا',
  wind: 'الرياح',
  sourceLive: 'طقس مباشر',
  sourceDemo: 'طقس تجريبي',
  effectsOn: 'المؤثرات مفعّلة',
  effectsOff: 'المؤثرات معطّلة',
  effectsToggleLabel: 'تبديل مؤثرات الطقس',
  tempUnitLabel: 'تبديل مئوي / فهرنهايت',
  weatherUnavailable: 'الطقس غير متاح',
  navSpots: 'قائمة المواقع',
  sideLabel: 'خريطة اليابان المصوّرة',
  condClear: 'صافٍ',
  condPartly: 'غائم جزئيًا',
  condCloudy: 'غائم',
  condFog: 'ضباب',
  condRain: 'مطر',
  condSnow: 'ثلج',
  condThunder: 'عاصفة رعدية',
  showAirports: 'إظهار المطارات',
  hideAirports: 'إخفاء المطارات',
  airportBadge: 'مطار',
  airportClose: 'إغلاق معلومات المطار',
};

const ko: UIStrings = {
  appTitle: '일러스트 일본 여행 지도',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: '레이어 1 · 47개 도도부현의 대표 명소 — 그림책을 넘기듯 일본을 하나씩 발견하세요',
  hint: '드래그로 이동 · 휠/핀치로 확대 · 일러스트 클릭',
  themeLabel: '테마',
  introTitle: '전체 지도에서 탐험 시작',
  introBody: '확대하면 더 많은 일러스트와 지명이 나타납니다. 일러스트를 클릭하면 그 지역으로 이동합니다. 날씨 효과는 보고 있는 지역에 따라 달라집니다.',
  legend1: '전국 개관: 대표 일러스트',
  legend2: '확대 후: 더 많은 지역과 지명',
  legend3: '깊이 확대: 작은 명소까지 등장',
  spotListTitle: '대표 명소',
  regionAll: '전체',
  regionTabsLabel: '지역별 필터',
  locateBtn: '이곳으로 이동',
  level2Btn: '세부 지역 탐험 (레이어 2 · 준비 중)',
  level2Title: '레이어 2 지도는 아직 준비 중입니다',
  closeLabel: '닫기',
  clickToOpen: '일러스트를 클릭해 확대',
  fullMap: '전체 지도',
  zoomIn: '확대',
  zoomOut: '축소',
  resetView: '전체 지도로 돌아가기',
  mapLabel: '일본 지도 (레이어 1)',
  credits: '지도 원본: miruky/nihonmap (Natural Earth 데이터, MIT) · 일러스트: 통일된 스타일의 오리지널 벡터 · 명소는 실제 좌표에 배치 · 날씨: Open-Meteo',
  weatherWindow: '현재 지역 날씨',
  wind: '바람',
  sourceLive: '실시간 날씨',
  sourceDemo: '데모 날씨',
  effectsOn: '효과 켬',
  effectsOff: '효과 끔',
  effectsToggleLabel: '날씨 효과 전환',
  tempUnitLabel: '섭씨 / 화씨 전환',
  weatherUnavailable: '날씨 정보 없음',
  navSpots: '명소 목록',
  sideLabel: '일러스트 일본 지도',
  condClear: '맑음',
  condPartly: '구름 조금',
  condCloudy: '흐림',
  condFog: '안개',
  condRain: '비',
  condSnow: '눈',
  condThunder: '뇌우',
  showAirports: '공항 표시',
  hideAirports: '공항 숨기기',
  airportBadge: '공항',
  airportClose: '공항 정보 닫기',
};

const it: UIStrings = {
  appTitle: 'Atlante illustrato del Giappone',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: 'Livello 1 · Grandi paesaggi delle 47 prefetture — scopri il Giappone sfogliando un libro illustrato',
  hint: 'Trascina per spostarti · Rotella o pizzica per lo zoom · Clicca un’illustrazione',
  themeLabel: 'Tema',
  introTitle: 'Inizia dalla mappa completa',
  introBody: 'Zooma e compariranno altre illustrazioni e nomi di luoghi; clicca un’illustrazione per volare in quella zona. Gli effetti meteo seguono la regione visualizzata.',
  legend1: 'Panoramica: illustrazioni simbolo',
  legend2: 'Avvicinandoti: più zone e nomi',
  legend3: 'Zoom profondo: ogni angolo appare',
  spotListTitle: 'Zone da visitare',
  regionAll: 'Tutte',
  regionTabsLabel: 'Filtra per regione',
  locateBtn: 'Vai a questo luogo',
  level2Btn: 'Esplora le sottozone (livello 2 · in arrivo)',
  level2Title: 'Le mappe del livello 2 non sono ancora pronte',
  closeLabel: 'Chiudi i dettagli',
  clickToOpen: 'Clicca l’illustrazione per ingrandire',
  fullMap: 'Mappa completa',
  zoomIn: 'Zoom avanti',
  zoomOut: 'Zoom indietro',
  resetView: 'Torna alla mappa completa',
  mapLabel: 'Mappa del Giappone (livello 1)',
  credits: 'Mappa base: miruky/nihonmap (dati Natural Earth, MIT) · Illustrazioni: vettori originali in stile unificato · Luoghi posizionati con coordinate reali · Meteo: Open-Meteo',
  weatherWindow: 'Meteo qui',
  wind: 'Vento',
  sourceLive: 'Meteo in tempo reale',
  sourceDemo: 'Meteo dimostrativo',
  effectsOn: 'Effetti attivi',
  effectsOff: 'Effetti disattivati',
  effectsToggleLabel: 'Attiva/disattiva effetti meteo',
  tempUnitLabel: 'Cambia Celsius / Fahrenheit',
  weatherUnavailable: 'Meteo non disponibile',
  navSpots: 'Elenco dei luoghi',
  sideLabel: 'Mappa illustrata del Giappone',
  condClear: 'Sereno',
  condPartly: 'Parzialmente nuvoloso',
  condCloudy: 'Coperto',
  condFog: 'Nebbia',
  condRain: 'Pioggia',
  condSnow: 'Neve',
  condThunder: 'Temporale',
  showAirports: 'Mostra aeroporti',
  hideAirports: 'Nascondi aeroporti',
  airportBadge: 'Aeroporto',
  airportClose: 'Chiudi info aeroporto',
};

const ru: UIStrings = {
  appTitle: 'Иллюстрированный атлас Японии',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: 'Уровень 1 · Главные достопримечательности 47 префектур — открывайте Японию как страницы книжки с картинками',
  hint: 'Тяните, чтобы переместить · Колесо или щипок для масштаба · Кликните по иллюстрации',
  themeLabel: 'Тема',
  introTitle: 'Начните с полной карты',
  introBody: 'Приближайте карту — появятся новые иллюстрации и названия мест; кликните по любой иллюстрации, чтобы перелететь туда. Погодные эффекты меняются вместе с регионом.',
  legend1: 'Обзор: знаковые иллюстрации',
  legend2: 'Ближе: больше регионов и названий',
  legend3: 'Глубокий зум: появляются даже мелкие места',
  spotListTitle: 'Достопримечательности',
  regionAll: 'Все',
  regionTabsLabel: 'Фильтр по регионам',
  locateBtn: 'Перелететь к месту',
  level2Btn: 'Исследовать подрайоны (уровень 2 · в планах)',
  level2Title: 'Карты второго уровня пока не готовы',
  closeLabel: 'Закрыть подробности',
  clickToOpen: 'Кликните по иллюстрации, чтобы приблизить',
  fullMap: 'Полная карта',
  zoomIn: 'Приблизить',
  zoomOut: 'Отдалить',
  resetView: 'Вернуться к полной карте',
  mapLabel: 'Карта Японии (уровень 1)',
  credits: 'Основа карты: miruky/nihonmap (данные Natural Earth, MIT) · Иллюстрации: оригинальная векторная графика в едином стиле · Места по реальным координатам · Погода: Open-Meteo',
  weatherWindow: 'Погода здесь',
  wind: 'Ветер',
  sourceLive: 'Погода в реальном времени',
  sourceDemo: 'Демо-погода',
  effectsOn: 'Эффекты включены',
  effectsOff: 'Эффекты выключены',
  effectsToggleLabel: 'Включить/выключить погодные эффекты',
  tempUnitLabel: 'Переключить Цельсий / Фаренгейт',
  weatherUnavailable: 'Погода недоступна',
  navSpots: 'Список мест',
  sideLabel: 'Иллюстрированная карта Японии',
  condClear: 'Ясно',
  condPartly: 'Переменная облачность',
  condCloudy: 'Пасмурно',
  condFog: 'Туман',
  condRain: 'Дождь',
  condSnow: 'Снег',
  condThunder: 'Гроза',
  showAirports: 'Показать аэропорты',
  hideAirports: 'Скрыть аэропорты',
  airportBadge: 'Аэропорт',
  airportClose: 'Закрыть информацию об аэропорте',
};

const th: UIStrings = {
  appTitle: 'แอตลาสท่องเที่ยวญี่ปุ่นภาพประกอบ',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: 'ชั้นที่ 1 · แหล่งท่องเที่ยวสำคัญใน 47 จังหวัด — ค้นพบญี่ปุ่นเหมือนพลิกอ่านหนังสือภาพ',
  hint: 'ลากเพื่อเลื่อน · สกรอลล์หรือบีบนิ้วเพื่อซูม · คลิกที่ภาพประกอบ',
  themeLabel: 'ธีม',
  introTitle: 'เริ่มสำรวจจากแผนที่ทั้งหมด',
  introBody: 'ซูมเข้าไปแล้วจะมีภาพประกอบและชื่อสถานที่ปรากฏขึ้นเพิ่มเติม คลิกที่ภาพประกอบเพื่อบินไปยังพื้นที่นั้น เอฟเฟกต์สภาพอากาศเปลี่ยนตามภูมิภาคที่ดูอยู่',
  legend1: 'ภาพรวม: ภาพประกอบเด่น',
  legend2: 'ซูมเข้า: พื้นที่และชื่อเพิ่มขึ้น',
  legend3: 'ซูมลึก: ทุกจุดเล็กปรากฏ',
  spotListTitle: 'แหล่งท่องเที่ยว',
  regionAll: 'ทั้งหมด',
  regionTabsLabel: 'กรองตามภูมิภาค',
  locateBtn: 'ไปยังจุดนี้',
  level2Btn: 'สำรวจพื้นที่ย่อย (ชั้นที่ 2 · วางแผนไว้)',
  level2Title: 'แผนที่ชั้นที่ 2 ยังไม่พร้อม',
  closeLabel: 'ปิดรายละเอียด',
  clickToOpen: 'คลิกภาพประกอบเพื่อซูม',
  fullMap: 'แผนที่ทั้งหมด',
  zoomIn: 'ซูมเข้า',
  zoomOut: 'ซูมออก',
  resetView: 'กลับสู่แผนที่ทั้งหมด',
  mapLabel: 'แผนที่ญี่ปุ่น (ชั้นที่ 1)',
  credits: 'แผนที่ฐาน: miruky/nihonmap (ข้อมูล Natural Earth, MIT) · ภาพประกอบ: งานเวกเตอร์ต้นฉบับสไตล์เดียวกัน · ตำแหน่งตามพิกัดจริง · สภาพอากาศ: Open-Meteo',
  weatherWindow: 'สภาพอากาศที่นี่',
  wind: 'ลม',
  sourceLive: 'สภาพอากาศสด',
  sourceDemo: 'สภาพอากาศตัวอย่าง',
  effectsOn: 'เปิดเอฟเฟกต์',
  effectsOff: 'ปิดเอฟเฟกต์',
  effectsToggleLabel: 'สลับเอฟเฟกต์สภาพอากาศ',
  tempUnitLabel: 'สลับเซลเซียส / ฟาเรนไฮต์',
  weatherUnavailable: 'ไม่มีข้อมูลสภาพอากาศ',
  navSpots: 'รายการสถานที่',
  sideLabel: 'แผนที่ภาพประกอบญี่ปุ่น',
  condClear: 'แจ่มใส',
  condPartly: 'เมฆบางส่วน',
  condCloudy: 'เมฆมาก',
  condFog: 'หมอก',
  condRain: 'ฝน',
  condSnow: 'หิมะ',
  condThunder: 'พายุฝนฟ้าคะนอง',
  showAirports: 'แสดงสนามบิน',
  hideAirports: 'ซ่อนสนามบิน',
  airportBadge: 'สนามบิน',
  airportClose: 'ปิดข้อมูลสนามบิน',
};

export const UI: Record<Locale, UIStrings> = { zh, en, ja, de, fr, es, pt, ar, ko, it, ru, th };

/* Suggestion 17：各语言完整 BCP-47 标签（<html lang> 与 hreflang 使用） */
export const LOCALE_BCP47: Record<Locale, string> = {
  zh: 'zh-CN', en: 'en', ja: 'ja', de: 'de', fr: 'fr', es: 'es',
  pt: 'pt-BR', ar: 'ar', ko: 'ko', it: 'it', ru: 'ru', th: 'th',
};

/* Suggestion 18：语言选择下拉框的 aria-label（12 语言） */
export const LANG_SELECT_LABEL: Record<Locale, string> = {
  zh: '选择语言', en: 'Select language', ja: '言語を選択',
  de: 'Sprache wählen', fr: 'Choisir la langue', es: 'Seleccionar idioma', pt: 'Selecionar idioma',
  ar: 'اختر اللغة', ko: '언어 선택', it: 'Seleziona lingua', ru: 'Выбрать язык', th: 'เลือกภาษา',
};

/* Suggestion 50：手机端「详情」按钮文案（由 App 移入字典，12 语言） */
export const DETAIL_BTN_I18N: Record<Locale, string> = {
  zh: '详情', en: 'Details', ja: '詳細',
  de: 'Details', fr: 'Détails', es: 'Detalles', pt: 'Detalhes',
  ar: 'التفاصيل', ko: '상세', it: 'Dettagli', ru: 'Подробнее', th: 'รายละเอียด',
};

export const LOCALES_ORDER: Locale[] = ['zh', 'en', 'ja', 'de', 'fr', 'es', 'pt', 'ar', 'ko', 'it', 'ru', 'th'];

export const LOCALE_NAMES: Record<Locale, string> = {
  zh: '中文',
  en: 'English',
  ja: '日本語',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
  pt: 'Português',
  ar: 'العربية',
  ko: '한국어',
  it: 'Italiano',
  ru: 'Русский',
  th: 'ไทย',
};

export function detectLocale(): Locale {
  /* Suggestion 3 / 52：优先级 ?lang= → localStorage → navigator → zh */
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q && q in UI) return q as Locale;
  } catch {
    /* ignore */
  }
  try {
    const saved = localStorage.getItem('atlas-lang') as Locale | null;
    if (saved && saved in UI) return saved;
  } catch {
    /* ignore */
  }
  const langs = [navigator.language, ...(navigator.languages ?? [])]
    .map((l) => (l || '').toLowerCase())
    .filter(Boolean);
  for (const lang of langs) {
    if (lang.startsWith('zh')) return 'zh';
    if (lang.startsWith('ja')) return 'ja';
    if (lang.startsWith('de')) return 'de';
    if (lang.startsWith('fr')) return 'fr';
    if (lang.startsWith('es')) return 'es';
    if (lang.startsWith('pt')) return 'pt';
    if (lang.startsWith('ar')) return 'ar';
    if (lang.startsWith('ko')) return 'ko';
    if (lang.startsWith('it')) return 'it';
    if (lang.startsWith('ru')) return 'ru';
    if (lang.startsWith('th')) return 'th';
  }
  return 'zh';
}

/** 景区 category 字段的本地化（key 为数据中的中文 category，未命中时回退原文） */
export const CATEGORY_I18N: Record<string, Record<Locale, string>> = {
  城市与雪国: {
    zh: '城市与雪国', en: 'City & Snow Country', ja: '雪国と都市',
    de: 'Stadt & Schneeland', fr: 'Ville & pays de neige', es: 'Ciudad y país de nieve', pt: 'Cidade e terra da neve',
    ar: 'مدينة وبلاد الثلوج', ko: '도시와 설국', it: 'Città e paese delle nevi', ru: 'Город и снежная страна', th: 'เมืองและแดนหิมะ',
  },
  自然田园: {
    zh: '自然田园', en: 'Countryside Nature', ja: '田園の自然',
    de: 'Natur & Ländliches', fr: 'Nature & campagnes', es: 'Naturaleza rural', pt: 'Natureza rural',
    ar: 'طبيعة وريف', ko: '자연과 전원', it: 'Natura & campagna', ru: 'Природа и сельская местность', th: 'ธรรมชาติและชนบท',
  },
  海岸美景: {
    zh: '海岸美景', en: 'Coastal Scenery', ja: '海岸の景勝',
    de: 'Küstenlandschaft', fr: 'Paysages côtiers', es: 'Paisaje costero', pt: 'Beleza costeira',
    ar: 'مناظر ساحلية', ko: '해안 절경', it: 'Paesaggio costiero', ru: 'Прибрежные пейзажи', th: 'วิวชายฝั่ง',
  },
  都市: {
    zh: '都市', en: 'City', ja: '都市',
    de: 'Großstadt', fr: 'Métropole', es: 'Ciudad', pt: 'Metrópole',
    ar: 'مدينة كبرى', ko: '대도시', it: 'Metropoli', ru: 'Мегаполис', th: 'มหานคร',
  },
  自然地标: {
    zh: '自然地标', en: 'Natural Landmark', ja: '自然のランドマーク',
    de: 'Naturdenkmal', fr: 'Site naturel emblématique', es: 'Hito natural', pt: 'Marco natural',
    ar: 'معلم طبيعي', ko: '천연 랜드마크', it: 'Simbolo naturale', ru: 'Природный ориентир', th: 'สถานที่ธรรมชาติเด่น',
  },
  山间村落: {
    zh: '山间村落', en: 'Mountain Village', ja: '山里の集落',
    de: 'Bergdorf', fr: 'Village de montagne', es: 'Pueblo de montaña', pt: 'Vila de montanha',
    ar: 'قرية جبلية', ko: '산간 마을', it: 'Borgo di montagna', ru: 'Горная деревня', th: 'หมู่บ้านภูเขา',
  },
  历史古都: {
    zh: '历史古都', en: 'Historic Capital', ja: '古都',
    de: 'Historische Hauptstadt', fr: 'Ancienne capitale', es: 'Capital histórica', pt: 'Capital histórica',
    ar: 'عاصمة تاريخية', ko: '역사의 옛 수도', it: 'Antica capitale', ru: 'Древняя столица', th: 'อดีตราชธานี',
  },
  历史遗迹: {
    zh: '历史遗迹', en: 'Historic Site', ja: '史跡',
    de: 'Historische Stätte', fr: 'Site historique', es: 'Lugar histórico', pt: 'Sítio histórico',
    ar: 'موقع تاريخي', ko: '역사 유적', it: 'Sito storico', ru: 'Историческое место', th: 'แหล่งประวัติศาสตร์',
  },
  在地吉祥物: {
    zh: '在地吉祥物', en: 'Local Mascot', ja: 'ご当地マスコット',
    de: 'Lokales Maskottchen', fr: 'Mascotte locale', es: 'Mascota local', pt: 'Mascote local',
    ar: 'تميمة محلية', ko: '지역 마스코트', it: 'Mascotte locale', ru: 'Местный талисман', th: 'มาสคอตประจำท้องถิ่น',
  },
  温泉街: {
    zh: '温泉街', en: 'Onsen Town', ja: '温泉街',
    de: 'Onsen-Städtchen', fr: 'Ville d’onsen', es: 'Pueblo termal', pt: 'Cidade de onsen',
    ar: 'بلدة ينابيع حارة', ko: '온천 마을', it: 'Città termale (onsen)', ru: 'Онсэн-городок', th: 'เมืองออนเซ็น',
  },
  历史神社: {
    zh: '历史神社', en: 'Historic Shrine', ja: '神社',
    de: 'Historischer Schrein', fr: 'Sanctuaire historique', es: 'Santuario histórico', pt: 'Santuário histórico',
    ar: 'مزار تاريخي', ko: '역사 신사', it: 'Santuario storico', ru: 'Историческое святилище', th: 'ศาลเจ้าประวัติศาสตร์',
  },
  自然高山: {
    zh: '自然高山', en: 'Alpine Nature', ja: '高山の自然',
    de: 'Alpennatur', fr: 'Nature alpine', es: 'Naturaleza alpina', pt: 'Natureza alpina',
    ar: 'طبيعة جبلية عالية', ko: '고산 자연', it: 'Natura alpina', ru: 'Высокогорная природа', th: 'ธรรมชาติภูเขาสูง',
  },
  历史庭园: {
    zh: '历史庭园', en: 'Historic Garden', ja: '庭園',
    de: 'Historischer Garten', fr: 'Jardin historique', es: 'Jardín histórico', pt: 'Jardim histórico',
    ar: 'حديقة تاريخية', ko: '역사 정원', it: 'Giardino storico', ru: 'Исторический сад', th: 'อุทยานประวัติศาสตร์',
  },
  自然山岳: {
    zh: '自然山岳', en: 'Mountain Nature', ja: '山岳の自然',
    de: 'Bergnatur', fr: 'Nature montagneuse', es: 'Naturaleza de montaña', pt: 'Natureza montanhosa',
    ar: 'طبيعة جبلية', ko: '산악 자연', it: 'Natura montana', ru: 'Горная природа', th: 'ธรรมชาติภูเขา',
  },
  自然湖泊: {
    zh: '自然湖泊', en: 'Lake Nature', ja: '湖沼の自然',
    de: 'Seenlandschaft', fr: 'Nature lacustre', es: 'Naturaleza de lagos', pt: 'Natureza lacustre',
    ar: 'طبيعة البحيرات', ko: '호수 자연', it: 'Natura lacustre', ru: 'Озёрная природа', th: 'ธรรมชาติทะเลสาบ',
  },
  自然瀑布: {
    zh: '自然瀑布', en: 'Waterfall', ja: '滝',
    de: 'Wasserfall', fr: 'Cascade', es: 'Cascada', pt: 'Cachoeira',
    ar: 'شلال', ko: '폭포', it: 'Cascata', ru: 'Водопад', th: 'น้ำตก',
  },
  自然地形: {
    zh: '自然地形', en: 'Natural Terrain', ja: '地形',
    de: 'Naturlandschaft', fr: 'Relief naturel', es: 'Relieve natural', pt: 'Relevo natural',
    ar: 'تضاريس طبيعية', ko: '자연 지형', it: 'Terreno naturale', ru: 'Природный рельеф', th: 'ภูมิประเทศธรรมชาติ',
  },
  海岸自然: {
    zh: '海岸自然', en: 'Coastal Nature', ja: '海岸の自然',
    de: 'Küstennatur', fr: 'Nature côtière', es: 'Naturaleza costera', pt: 'Natureza costeira',
    ar: 'طبيعة ساحلية', ko: '해안 자연', it: 'Natura costiera', ru: 'Прибрежная природа', th: 'ธรรมชาติชายฝั่ง',
  },
  自然峡谷: {
    zh: '自然峡谷', en: 'Gorge', ja: '峡谷',
    de: 'Schlucht', fr: 'Gorge', es: 'Garganta', pt: 'Garganta',
    ar: 'وادٍ ضيق', ko: '협곡', it: 'Gola', ru: 'Ущелье', th: 'หุบเขา',
  },
  自然地层: {
    zh: '自然地层', en: 'Natural Formations', ja: '地層',
    de: 'Gesteinsformationen', fr: 'Formations naturelles', es: 'Formaciones naturales', pt: 'Formações naturais',
    ar: 'تكوينات طبيعية', ko: '지층', it: 'Formazioni naturali', ru: 'Природные образования', th: 'ธรณีสัณฐานธรรมชาติ',
  },
  自然火山: {
    zh: '自然火山', en: 'Volcano', ja: '火山',
    de: 'Vulkan', fr: 'Volcan', es: 'Volcán', pt: 'Vulcão',
    ar: 'بركان', ko: '화산', it: 'Vulcano', ru: 'Вулкан', th: 'ภูเขาไฟ',
  },
  海岛自然: {
    zh: '海岛自然', en: 'Island Nature', ja: '離島の自然',
    de: 'Inselnatur', fr: 'Nature insulaire', es: 'Naturaleza isleña', pt: 'Natureza insular',
    ar: 'طبيعة الجزيرة', ko: '섬 자연', it: 'Natura insulare', ru: 'Природа островов', th: 'ธรรมชาติเกาะ',
  },
  海岛城市: {
    zh: '海岛城市', en: 'Island City', ja: '離島の都市',
    de: 'Inselstadt', fr: 'Ville insulaire', es: 'Ciudad isleña', pt: 'Cidade insular',
    ar: 'مدينة جزيرية', ko: '섬 도시', it: 'Città insulare', ru: 'Город на острове', th: 'เมืองบนเกาะ',
  },
  城堡与吉祥物: {
    zh: '城堡与吉祥物', en: 'Castle & Mascot', ja: '城とマスコット',
    de: 'Burg & Maskottchen', fr: 'Château & mascotte', es: 'Castillo y mascota', pt: 'Castelo e mascote',
    ar: 'قلعة وتميمة', ko: '성과 마스코트', it: 'Castello & mascotte', ru: 'Замок и талисман', th: 'ปราสาทและมาสคอต',
  },
  都市与城迹: {
    zh: '都市与城迹', en: 'City & Castle Ruins', ja: '都市と城跡',
    de: 'Stadt & Burgruine', fr: 'Ville & ruines de château', es: 'Ciudad y ruinas del castillo', pt: 'Cidade e ruínas do castelo',
    ar: 'مدينة وأطلال قلعة', ko: '도시와 성터', it: 'Città & roccaforte', ru: 'Город и руины замка', th: 'เมืองและซากปราสาท',
  },
  都市与海湾: {
    zh: '都市与海湾', en: 'City & Bay', ja: '都市と湾',
    de: 'Stadt & Bucht', fr: 'Ville & baie', es: 'Ciudad y bahía', pt: 'Cidade e baía',
    ar: 'مدينة وخليج', ko: '도시와 만', it: 'Città & baia', ru: 'Город и бухта', th: 'เมืองและอ่าว',
  },
};

export function localizedCategory(category: string, locale: Locale): string {
  return CATEGORY_I18N[category]?.[locale] ?? category;
}

/** 主题（themes.json）的本地化，key 为主题 id */
export const THEME_I18N: Record<string, Record<Locale, string>> = {
  scenic: {
    zh: '风景', en: 'Scenic', ja: '風景',
    de: 'Landschaft', fr: 'Paysage', es: 'Paisaje', pt: 'Paisagem',
    ar: 'مناظر طبيعية', ko: '풍경', it: 'Paesaggio', ru: 'Пейзаж', th: 'ทิวทัศน์',
  },
};

/** nihonmap 的地方区分（日文）本地化 */
export const REGION_I18N: Record<string, Record<Locale, string>> = {
  北海道: {
    zh: '北海道', en: 'Hokkaido', ja: '北海道',
    de: 'Hokkaido', fr: 'Hokkaido', es: 'Hokkaido', pt: 'Hokkaido',
    ar: 'هوكايدو', ko: '홋카이도', it: 'Hokkaido', ru: 'Хоккайдо', th: 'ฮกไกโด',
  },
  東北: {
    zh: '东北', en: 'Tohoku', ja: '東北',
    de: 'Tohoku', fr: 'Tohoku', es: 'Tohoku', pt: 'Tohoku',
    ar: 'توهوكو', ko: '도호쿠', it: 'Tohoku', ru: 'Тохоку', th: 'โทโฮกุ',
  },
  関東: {
    zh: '关东', en: 'Kanto', ja: '関東',
    de: 'Kanto', fr: 'Kanto', es: 'Kanto', pt: 'Kanto',
    ar: 'كانتو', ko: '간토', it: 'Kanto', ru: 'Канто', th: 'คันโต',
  },
  中部: {
    zh: '中部', en: 'Chubu', ja: '中部',
    de: 'Chubu', fr: 'Chubu', es: 'Chubu', pt: 'Chubu',
    ar: 'تشوبو', ko: '주부', it: 'Chubu', ru: 'Тюбу', th: 'ชูบุ',
  },
  近畿: {
    zh: '关西', en: 'Kansai', ja: '近畿',
    de: 'Kansai', fr: 'Kansai', es: 'Kansai', pt: 'Kansai',
    ar: 'كانساي', ko: '간사이', it: 'Kansai', ru: 'Кансай', th: 'คันไซ',
  },
  中国: {
    zh: '中国地方', en: 'Chugoku', ja: '中国地方',
    de: 'Chugoku', fr: 'Chugoku', es: 'Chugoku', pt: 'Chugoku',
    ar: 'تشوغوكو', ko: '주고쿠', it: 'Chugoku', ru: 'Тюгоку', th: 'ชูโงกุ',
  },
  四国: {
    zh: '四国', en: 'Shikoku', ja: '四国',
    de: 'Shikoku', fr: 'Shikoku', es: 'Shikoku', pt: 'Shikoku',
    ar: 'شيكوكو', ko: '시코쿠', it: 'Shikoku', ru: 'Сикоку', th: 'ชิโกกุ',
  },
  九州・沖縄: {
    zh: '九州·冲绳', en: 'Kyushu & Okinawa', ja: '九州・沖縄',
    de: 'Kyushu & Okinawa', fr: 'Kyushu & Okinawa', es: 'Kyushu y Okinawa', pt: 'Kyushu e Okinawa',
    ar: 'كيوشو وأوكيناوا', ko: '규슈·오키나와', it: 'Kyushu e Okinawa', ru: 'Кюсю и Окинава', th: 'คีวชูและโอกินาว่า',
  },
};

/** 地方区分本地化：未命中时回退原文（日文 key） */
export function localizedRegion(region: string, locale: Locale): string {
  return REGION_I18N[region]?.[locale] ?? region;
}
