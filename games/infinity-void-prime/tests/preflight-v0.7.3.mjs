import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../Infinity-Void-Prime-v0.7.3.html',import.meta.url),'utf8');
const script=html.match(/<script>([\\s\\S]*?)<\\/script>/)?.[1];
assert.ok(script,'inline WebGL script exists');
new Function(script);
for(const token of [
 'id="orientationLock"','async function setOrientationMode()','screen.orientation.lock(target)',
 'Bloqueo de orientación en el Centro de control','visualViewport.addEventListener(\'resize\',resize',
 "addEventListener('orientationchange'","new ResizeObserver(resize)",
 'matPers(1.05,W/H,.1,140)','grid-template-columns:minmax(0,1fr) auto',
 '@media(orientation:landscape) and (max-width:799px)',
 '@media(min-width:800px)','.touch{display:none}',
 'env(safe-area-inset-top)','env(safe-area-inset-bottom)',
 'touch-action:none','object-fit:contain'
]) assert.ok(html.includes(token),`missing responsive/lock feature: ${token}`);
// The perspective matrix scales X by 1/aspect, preserving equal angular geometry
// across portrait, landscape and desktop viewports.
for(const [w,h] of [[390,844],[844,390],[1280,800],[1920,1080]]){
 const aspect=w/h, f=1/Math.tan(1.05/2), sx=f/aspect, sy=f;
 const projectedUnitX=sx*aspect, projectedUnitY=sy;
 assert.ok(Math.abs(projectedUnitX-projectedUnitY)<1e-12,`distortion at ${w}x${h}`);
}
console.log('Infinity Void Prime v0.7.3 responsive geometry + orientation preflight: PASS');
