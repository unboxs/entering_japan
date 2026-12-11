# Japan Illustrated Atlas — MVP 设计文档

来源：项目规格（第一层地图、统一插画风格、经纬度定位、可扩展数据结构）。本文件为执行时的设计记录。

## 意图与目标
以 nihonmap 的 47 都道府县真实轮廓为底图，在经纬度对应的位置叠加统一风格的景观插画，
用户通过缩放逐步发现景区：低缩放只显示代表性插画，高缩放显示更多景区与名称。
当前仅第一层（旅游区域），但数据结构预留第二、三层与多主题（仅架构预留，不实现切换）。

## 非目标
第二/三层地图、登录、评论、AI 对话、路线规划、多主题切换 UI。首批仅 12 个样板景区，
验证定位/密度/交互后再扩展（规格 §10）。

## nihonmap 评估结论（已实测源码，commit bd83ce0）
- 零运行时依赖的 TS 库；`prefectureFeatures`（47 都道府县轮廓+代码/名称/地方区分）、
  `ringsToPath`、`ringsBounds`、`lonLatToXY([lon,lat])`、`renderJapanMap`/`JapanMap` 均公开。
- 投影为等距圆柱近似：`x=(lon·cosLat−minX)·scale`，`y=(−lat−minY)·scale`，scale≈54 单位/°纬度。
- 包为 `private:true` 且无 exports 字段，不能作为 npm 包正常引入；
  采用** vendoring**（复制 `src/lib` 到 `src/nihonmap/`，保留 MIT 许可证与来源说明）。

## 方案（备选与取舍）
A. 用 `renderJapanMap` 注入 innerHTML 再叠 HTML 图钉 —— 否：缩放需重渲染字符串，图钉不在 SVG 图层内，缩放/定位易错。
B. **自有 React SVG 引擎 + 直接消费 nihonmap 数据与投影**（`prefectureFeatures`/`ringsToPath`/`lonLatToXY`/`ringsBounds`）—— 选此：真分层（底图/插画/名称/标注）、经纬度定位满足规格 §8，平移缩放时插画自动跟随。
C. Leaflet + GeoJSON 瓦片 —— 否：照片瓦片与插画图鉴美学冲突，过重。

插画方案：统一手绘 **矢量 SVG 场景组件**（同一调色板：米白/青绿/朱红/浅蓝/暖黄、统一描边与接地阴影、透明背景、归一化画幅），通过 `illustration` 键与数据解耦。
不采用 AI 位图拼接：位图透明背景不可控、跨图色调难统一（规格 §3.8/§4）。后续可替换为统一生成的透明 PNG 而不动地图代码。

## 关键设计
- **坐标**：景区只存 `latitude/longitude`；`lonLatToXY` 转 SVG 世界坐标，禁止手工猜像素。沖縄不使用 inset（`okinawaInset:false` 等价路径），保证那霸/石垣的经纬度直接映射正确（捷径：全图对角线显示，省去 inset 变换对标记的二次换算）。
- **缩放可见性**：每景区 `priority` 1–3。k<1.8 仅 priority 1；k<3.2 显示 ≤2；否则全显。悬停/选中景区强制显示。
  插画世界尺寸随 k 开方收缩（屏幕尺寸缓慢增长），避免遮挡与重叠；密集簇（京都/大阪/奈良相距仅约 20 世界单位）
  通过 priority 分级 + 数据内 `offset` 垂直错位解决。
- **交互**：滚轮以光标为中心缩放、拖动平移（区分点击阈值）、双指捏合、按钮缩放/复位；点击插画平滑动画定位居中并放大；
  悬停显示小卡片（名称/缩略插画/简介），不遮挡主地图。
- **数据**：`src/data/attractions.json`（规格 §6 全字段 + `priority`、`offset`、`themes`、`source` 版权）；
  `children: string[]` 预留第二层；`src/data/themes.json` 单主题 `scenic` 配置预留切换。
- **样板景区（12）**：札幌、富良野、松岛、东京、富士山·河口湖、白川乡、京都、奈良、大阪、广岛·宫岛、福冈、那霸。

## 我的默认决定（可纠正）
UI 语言中文（名称同时含日/英）；插画为原创矢量而非 AI 位图；沖縄不做 inset。
