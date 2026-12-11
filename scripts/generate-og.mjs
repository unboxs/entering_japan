#!/usr/bin/env node
/**
 * 生成 public/og-image.png（1200×630 的最小 PNG，纯 Node 实现，无第三方依赖）。
 * 用法：node scripts/generate-og.mjs
 * 画面：米色纸面背景 + 居中红色圆（日之丸意象）+ 底部墨色条。
 */
import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const W = 1200;
const H = 630;
const PAPER = [246, 241, 229]; // #f6f1e5
const INK = [51, 82, 78]; // #33524e
const SHU = [200, 84, 63]; // #c8543f

/* 未过滤扫描线：每行 1 字节 filter(0) + W×3 字节 RGB */
const raw = Buffer.alloc((W * 3 + 1) * H);
let o = 0;
for (let y = 0; y < H; y++) {
  raw[o++] = 0;
  for (let x = 0; x < W; x++) {
    let px = PAPER;
    const dx = x - W / 2;
    const dy = y - H / 2;
    if (dx * dx + dy * dy <= 150 * 150) px = SHU;
    else if (y >= H - 20) px = INK;
    raw[o++] = px[0];
    raw[o++] = px[1];
    raw[o++] = px[2];
  }
}

/* CRC32（PNG 用） */
const CRC_TABLE = new Int32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 2; // color type: truecolor RGB
// ihdr[10..12] = compression 0 / filter 0 / interlace 0（Buffer 默认已为 0）

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]);

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'og-image.png');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, png);
console.log(`og-image: wrote ${out} (${W}x${H}, ${png.length} bytes)`);
