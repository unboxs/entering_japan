# Vendored nihonmap

本目录为 https://github.com/miruky/nihonmap （commit bd83ce0ad86fe63fac4206b9852d3b28409423b6）
的 `src/lib` 原样复制（剔除 `*.test.ts`），见同目录 `LICENSE`（MIT）。

采用 vendoring 的原因：上游包为 `private: true` 且无 `exports` 字段，无法直接以 npm 依赖引入。
本应用直接使用其 `prefectureFeatures`、`ringsToPath`、`ringsBounds`、`lonLatToXY` 数据与投影，
由 React SVG 层负责分层渲染（底图 / 插画 / 名称），不修改上游代码。
