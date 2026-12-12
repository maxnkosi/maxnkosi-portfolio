// Renders still frames of the band shader (public/shader/*.webp), shown on
// devices without GPU acceleration. Uses the shader source from
// src/components/ShaderBand.tsx, at the same still time as reduced motion.
// Needs Playwright with Chromium: `node scripts/make-shader-posters.cjs`.
// Re-run whenever the shader changes.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const src = fs.readFileSync(path.join(root, "src/components/ShaderBand.tsx"), "utf8");
const pick = (name) => src.match(new RegExp(`const ${name} = ([\`"])([\\s\\S]*?)\\1;`))[2];
const VERT = pick("VERT");
const FRAG = pick("FRAG");

const page = (w, h, dark, g, dv) => `<canvas id=c width=${w} height=${h}></canvas><script>
const cv=document.getElementById('c');const gl=cv.getContext('webgl',{preserveDrawingBuffer:true});
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,${JSON.stringify(VERT)}));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,${JSON.stringify(FRAG)}));gl.linkProgram(p);gl.useProgram(p);
const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
const l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const U=k=>gl.getUniformLocation(p,k);
gl.viewport(0,0,${w},${h});gl.uniform2f(U('r'),${w},${h});gl.uniform1f(U('t'),12);gl.uniform2f(U('m'),.5,.5);
gl.uniform1f(U('d'),${dark ? 1 : 0});gl.uniform1f(U('g'),${g});gl.uniform4f(U('lg'),0,0,0,0);gl.uniform1f(U('lg4'),0);gl.uniform1f(U('dv'),${dv});
gl.drawArrays(gl.TRIANGLES,0,6);window.png=cv.toDataURL('image/png');
</script>`;

(async () => {
  const outDir = path.join(root, "public/shader");
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
  // wide: desktop hero (1440 x 75vh of 900); narrow: phone hero at 2x.
  for (const [size, w, h] of [["wide", 1440, 675], ["narrow", 824, 600]]) {
    // Five columns with dividers (home, footer); one glass, no dividers ("g1-nodiv-", All projects hero).
    for (const [theme, g, dv, prefix] of [["dark", 5, 1, ""], ["light", 5, 1, ""], ["dark", 1, 0, "g1-nodiv-"], ["light", 1, 0, "g1-nodiv-"]]) {
      const tab = await browser.newPage();
      await tab.setContent(page(w, h, theme === "dark", g, dv));
      const data = await tab.waitForFunction(() => window.png).then((r) => r.jsonValue());
      await tab.close();
      const buf = Buffer.from(data.split(",")[1], "base64");
      const out = path.join(outDir, `${prefix}${theme}-${size}.webp`);
      await sharp(buf).webp({ quality: 72 }).toFile(out);
      console.log("wrote", path.relative(root, out), fs.statSync(out).size);
    }
  }
  await browser.close();
})();
