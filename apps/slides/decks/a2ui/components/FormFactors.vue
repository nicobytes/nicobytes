<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const root = ref<HTMLElement | null>(null)
let timers: number[] = []
let observer: IntersectionObserver | undefined
let onVis: (() => void) | undefined

onMounted(() => {
  const el = root.value
  if (!el) return
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const devs = Array.from(el.querySelectorAll<HTMLElement>('.ff-dev'))
  const lines = Array.from(el.querySelectorAll<HTMLElement>('.ff-ln'))
  if (reduce || !devs.length || !lines.length) return

  const payloads: [string, string][][] = [
    [['createSurface', '"home"'], ['Card', '"Pedido #7731"'], ['Text', '"Llega 8:12am"'], ['Button', '"Repetir"']],
    [['updateComponents', ''], ['Card', '"Gasto semanal"'], ['BarChart', '/spend'], ['Button', '"Tope de $90"']],
    [['updateComponents', ''], ['Card', '"Hora de entrega"'], ['ChoiceGroup', '/slots'], ['Button', '"Sábado 10am"']],
  ]

  let v = 0
  let visible = true
  const later = (fn: () => void, ms: number) => {
    timers.push(window.setTimeout(fn, ms))
  }
  const clear = () => {
    timers.forEach((id) => window.clearTimeout(id))
    timers = []
  }
  const showView = (dev: HTMLElement, n: number) => {
    dev.querySelectorAll<HTMLElement>('[data-ff-v]').forEach((node) => {
      node.classList.toggle('is-on', node.getAttribute('data-ff-v') === String(n))
    })
  }
  const cycle = () => {
    clear()
    const p = payloads[v]
    devs.forEach((d) => d.classList.add('is-wait'))
    lines.forEach((ln) => ln.classList.remove('is-on'))
    p.forEach((pair, i) => {
      later(() => {
        const ln = lines[i]
        if (!ln) return
        const name = ln.querySelector('b')
        const value = ln.querySelector('span')
        if (name) name.textContent = pair[0]
        if (value) value.textContent = pair[1]
        ln.classList.add('is-on')
      }, 100 + i * 150)
    })
    devs.forEach((d, i) => {
      later(() => {
        showView(d, v + 1)
        d.classList.remove('is-wait')
        d.classList.remove('is-paint')
        void d.offsetWidth
        d.classList.add('is-paint')
      }, 920 + i * 90)
    })
    later(() => {
      v = (v + 1) % payloads.length
      if (visible) cycle()
    }, 4150)
  }

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const was = visible
        visible = entry.isIntersecting
        if (visible && !was) cycle()
        if (!visible) clear()
      }
    }, { threshold: 0.2 })
    observer.observe(el)
  }
  onVis = () => {
    if (document.hidden) clear()
    else if (visible) cycle()
  }
  document.addEventListener('visibilitychange', onVis)
  later(() => {
    v = 1
    cycle()
  }, 2100)
})

onUnmounted(() => {
  timers.forEach((id) => window.clearTimeout(id))
  observer?.disconnect()
  if (onVis) document.removeEventListener('visibilitychange', onVis)
})
</script>

<template>
<div class="g-ff">
<div ref="root" class="ff" id="hero-form-factors" role="img" aria-label="Un mensaje A2UI renderizado de forma nativa en una TV, un browser de escritorio, una tablet, un celular y un reloj: el mismo contenido con un layout para cada pantalla"> <div class="ff-box" aria-hidden="true"> <!-- Wires: message → each device --> <svg class="ff-wires" viewBox="0 0 600 400" preserveAspectRatio="none"> <g class="ff-wire-base"> <path d="M300 108 C300 170 95 180 95 245"></path> <path d="M300 108 C300 180 280 190 280 260"></path> <path d="M300 108 C300 166 421 166 421 231"></path> <path d="M300 108 C300 170 510 172 510 238"></path> <path d="M300 108 C300 196 573 200 573 284"></path> </g> <g class="ff-wire-pkt"> <path style="--d:0s" d="M300 108 C300 170 95 180 95 245"></path> <path style="--d:.35s" d="M300 108 C300 180 280 190 280 260"></path> <path style="--d:.7s" d="M300 108 C300 166 421 166 421 231"></path> <path style="--d:1.05s" d="M300 108 C300 170 510 172 510 238"></path> <path style="--d:1.4s" d="M300 108 C300 196 573 200 573 284"></path> </g> <rect class="ff-wire-src" x="297" y="105" width="6" height="6"></rect> </svg> <!-- The message --> <div class="ff-src" style="--x:165;--y:0;--w:270;--h:108"> <div class="ff-src__hd"> <span>MENSAJE A2UI</span> </div> <div class="ff-src__body"> <p class="ff-ln is-on"><b>createSurface</b><span>"home"</span></p> <p class="ff-ln is-on"><b>Card</b><span>"Pedido #7731"</span></p> <p class="ff-ln is-on"><b>Text</b><span>"Llega 8:12am"</span></p> <p class="ff-ln is-on"><b>Button</b><span>"Repetir"</span><i class="ff-caret"></i></p> </div> </div> <!-- TV --> <div class="ff-dev ff-tv" data-ff-dev="tv" style="--x:0;--y:245;--w:190;--h:107"> <div class="ff-scr"> <div class="ff-skel"><i style="width:58%"></i><i style="width:84%"></i><i style="width:40%"></i></div> <div class="ff-view is-on" data-ff-v="1"> <div class="ff-row"> <i class="tb" style="width:40%"></i> <div class="ff-col"><i class="t" style="width:72%"></i><i class="t" style="width:48%"></i><i class="t" style="width:60%"></i><i class="b" style="width:44%"></i></div> </div> </div> <div class="ff-view" data-ff-v="2"> <i class="t" style="width:34%"></i> <div class="ff-row"> <div class="ff-ch" style="flex:1.4"><i style="height:45%"></i><i style="height:70%"></i><i style="height:52%"></i><i style="height:64%"></i><i class="hi" style="height:88%"></i><i style="height:58%"></i></div> <div class="ff-col"><i class="t" style="width:80%"></i><i class="t" style="width:55%"></i><i class="b" style="width:70%"></i></div> </div> </div> <div class="ff-view" data-ff-v="3"> <i class="t" style="width:38%"></i> <div class="ff-row"> <div class="ff-col"> <div class="ff-op on"><i class="r"></i><i class="t" style="width:60%"></i></div> <div class="ff-op"><i class="r"></i><i class="t" style="width:48%"></i></div> <div class="ff-op"><i class="r"></i><i class="t" style="width:54%"></i></div> </div> <div class="ff-col"><i class="b" style="width:70%"></i></div> </div> </div> </div> <i class="ff-tv__neck"></i> <i class="ff-tv__base"></i> </div> <!-- Desktop browser --> <div class="ff-dev ff-lap" data-ff-dev="lap" style="--x:205;--y:260;--w:150;--h:94"> <div class="ff-scr"> <div class="ff-skel"><i style="width:58%"></i><i style="width:84%"></i><i style="width:40%"></i></div> <div class="ff-view is-on" data-ff-v="1"> <div class="ff-row"> <div class="ff-sb"><i class="t" style="width:90%"></i><i class="t" style="width:70%"></i><i class="t" style="width:80%"></i></div> <div class="ff-col"><i class="tb" style="height:40%"></i><i class="t" style="width:70%"></i><i class="t" style="width:50%"></i><i class="b" style="width:56%"></i></div> </div> </div> <div class="ff-view" data-ff-v="2"> <div class="ff-row"> <div class="ff-sb"><i class="t" style="width:90%"></i><i class="t" style="width:70%"></i><i class="t" style="width:80%"></i></div> <div class="ff-col"><i class="t" style="width:46%"></i><div class="ff-ch"><i style="height:45%"></i><i style="height:70%"></i><i style="height:52%"></i><i style="height:64%"></i><i class="hi" style="height:88%"></i></div><i class="b" style="width:56%"></i></div> </div> </div> <div class="ff-view" data-ff-v="3"> <div class="ff-row"> <div class="ff-sb"><i class="t" style="width:90%"></i><i class="t" style="width:70%"></i><i class="t" style="width:80%"></i></div> <div class="ff-col"> <i class="t" style="width:46%"></i> <div class="ff-op on"><i class="r"></i><i class="t" style="width:62%"></i></div> <div class="ff-op"><i class="r"></i><i class="t" style="width:50%"></i></div> <div class="ff-op"><i class="r"></i><i class="t" style="width:56%"></i></div> <i class="b" style="width:56%"></i> </div> </div> </div> </div> <i class="ff-lap__base"></i> </div> <!-- Tablet --> <div class="ff-dev ff-tab" data-ff-dev="tab" style="--x:370;--y:231;--w:102;--h:131"> <div class="ff-scr"> <div class="ff-skel"><i style="width:58%"></i><i style="width:84%"></i><i style="width:40%"></i></div> <div class="ff-view is-on" data-ff-v="1"> <i class="tb" style="height:36%"></i><i class="t" style="width:74%"></i><i class="t" style="width:52%"></i><i class="t" style="width:64%"></i><i class="b" style="width:62%"></i> </div> <div class="ff-view" data-ff-v="2"> <i class="t" style="width:50%"></i><div class="ff-ch"><i style="height:45%"></i><i style="height:70%"></i><i style="height:52%"></i><i style="height:64%"></i><i class="hi" style="height:88%"></i></div><i class="t" style="width:60%"></i><i class="b" style="width:62%"></i> </div> <div class="ff-view" data-ff-v="3"> <i class="t" style="width:54%"></i> <div class="ff-op on"><i class="r"></i><i class="t" style="width:66%"></i></div> <div class="ff-op"><i class="r"></i><i class="t" style="width:52%"></i></div> <div class="ff-op"><i class="r"></i><i class="t" style="width:58%"></i></div> <i class="b" style="width:62%"></i> </div> </div> </div> <!-- Phone --> <div class="ff-dev ff-ph" data-ff-dev="ph" style="--x:478;--y:238;--w:64;--h:124"> <i class="ff-ph__island"></i> <div class="ff-scr"> <div class="ff-skel"><i style="width:58%"></i><i style="width:84%"></i><i style="width:40%"></i></div> <div class="ff-view is-on" data-ff-v="1"> <i class="tb" style="height:32%"></i><i class="t" style="width:80%"></i><i class="t" style="width:56%"></i><i class="t" style="width:68%"></i><i class="b" style="width:100%"></i> </div> <div class="ff-view" data-ff-v="2"> <i class="t" style="width:60%"></i><div class="ff-ch"><i style="height:45%"></i><i style="height:70%"></i><i style="height:52%"></i><i class="hi" style="height:88%"></i></div><i class="t" style="width:70%"></i><i class="b" style="width:100%"></i> </div> <div class="ff-view" data-ff-v="3"> <i class="t" style="width:64%"></i> <div class="ff-op on"><i class="r"></i><i class="t" style="width:70%"></i></div> <div class="ff-op"><i class="r"></i><i class="t" style="width:54%"></i></div> <div class="ff-op"><i class="r"></i><i class="t" style="width:62%"></i></div> <i class="b" style="width:100%"></i> </div> </div> </div> <!-- Watch --> <div class="ff-dev ff-w" data-ff-dev="w" style="--x:548;--y:293;--w:50;--h:60"> <i class="ff-w__band ff-w__band--top"></i> <i class="ff-w__band ff-w__band--bot"></i> <i class="ff-w__crown"></i> <div class="ff-scr"> <div class="ff-skel"><i style="width:70%"></i><i style="width:50%"></i></div> <div class="ff-view is-on" data-ff-v="1"> <i class="tb" style="height:40%"></i><i class="t" style="width:80%"></i><i class="b" style="width:100%"></i> </div> <div class="ff-view" data-ff-v="2"> <div class="ff-ch"><i style="height:45%"></i><i style="height:70%"></i><i class="hi" style="height:90%"></i></div><i class="b" style="width:100%"></i> </div> <div class="ff-view" data-ff-v="3"> <div class="ff-op on"><i class="r"></i><i class="t" style="width:70%"></i></div> <div class="ff-op"><i class="r"></i><i class="t" style="width:55%"></i></div> <i class="b" style="width:100%"></i> </div> </div> </div> <!-- Floor + labels --> <i class="ff-floor"></i> <div class="ff-lbl" style="--y:374;--x:0;--w:190"><b>TV</b></div> <div class="ff-lbl" style="--y:374;--x:196;--w:168"><b>DESKTOP</b></div> <div class="ff-lbl" style="--y:374;--x:370;--w:102"><b>TABLET</b></div> <div class="ff-lbl" style="--y:374;--x:478;--w:64"><b>CELULAR</b></div> <div class="ff-lbl" style="--y:374;--x:548;--w:50"><b>RELOJ</b></div> </div> </div>
</div>
</template>

<style>

.g-ff {
  --a2-text: #1f1f1f;
  --a2-text-secondary: #444746;
  --a2-text-muted: #747775;
  --a2-accent: #0b57d0;
  --a2-accent-border: rgba(11, 87, 208, 0.26);
  --a2-border: rgba(31, 31, 31, 0.09);
  --a2-border-strong: rgba(31, 31, 31, 0.16);
  --a2-surface: #ffffff;
  --a2-surface-raised: #ffffff;
  --a2-font-mono: "Google Sans Code", ui-monospace, monospace;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  container-type: size;
}
.g-ff .ff {
  width: min(100cqw, calc(100cqh * 600 / 400));
  max-width: 100%;
}

.g-ff .ff{container-type:inline-size;width:100%;--ff-ink: var(--a2-text);--ff-soft: var(--a2-text-muted);--ff-accent: var(--a2-accent);--ff-frame: var(--a2-border-strong);--ff-shell: var(--a2-surface-raised);--ff-screen: var(--a2-surface)}
.g-ff .ff-box{--px: calc(100cqw / 600);position:relative;height:calc(var(--px) * 400)}
.g-ff .ff-box>[style*=--x]{position:absolute;left:calc(var(--px) * var(--x));top:calc(var(--px) * var(--y, 0));width:calc(var(--px) * var(--w))}
.g-ff .ff-src{min-height:calc(var(--px) * var(--h));z-index:1;border:1px solid var(--ff-frame);background:var(--ff-screen);display:flex;flex-direction:column;overflow:hidden}
.g-ff .ff-src__hd{display:flex;justify-content:space-between;gap:calc(var(--px) * 8);padding:calc(var(--px) * 7) calc(var(--px) * 10) calc(var(--px) * 6);border-bottom:1px solid var(--a2-border);font-family:var(--a2-font-mono);font-size:max(7px,calc(var(--px) * 9.5));font-weight:700;letter-spacing:.1em;color:var(--ff-soft);white-space:nowrap}
.g-ff .ff-src__hd span:last-child{color:var(--ff-accent)}
.g-ff .ff-src__body{flex:1;display:flex;flex-direction:column;justify-content:center;gap:calc(var(--px) * 2.5);padding:calc(var(--px) * 5) calc(var(--px) * 10)}
.g-ff .ff-ln{margin:0;display:flex;align-items:center;gap:calc(var(--px) * 8);font-family:var(--a2-font-mono);font-size:max(7.5px,calc(var(--px) * 11.5));line-height:1.35;color:var(--ff-ink);white-space:nowrap;opacity:0;transform:translate(calc(var(--px) * -4));transition:opacity .28s ease,transform .28s ease}
.g-ff .ff-ln.is-on{opacity:1;transform:none}
.g-ff .ff-ln b{font-weight:600;color:var(--ff-accent);min-width:calc(var(--px) * 74)}
.g-ff .ff-ln span{color:var(--a2-text-secondary);overflow:hidden;text-overflow:ellipsis}
.g-ff .ff-caret{display:block;width:calc(var(--px) * 5);height:1.1em;background:var(--ff-accent);animation:ffCaret 1s steps(1) infinite}
@keyframes ffCaret{50%{opacity:0}
}
.g-ff .ff-wires{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.g-ff .ff-wire-base path{fill:none;stroke:var(--ff-frame);stroke-width:1;stroke-dasharray:2 4;vector-effect:non-scaling-stroke}
.g-ff .ff-wire-pkt path{fill:none;stroke:var(--ff-accent);stroke-width:2.5;stroke-linecap:round;stroke-dasharray:18 700;stroke-dashoffset:716;vector-effect:non-scaling-stroke;animation:ffPacket 2.4s cubic-bezier(.4,0,.6,1) infinite;animation-delay:var(--d, 0s)}
@keyframes ffPacket{to{stroke-dashoffset:300}
}
.g-ff .ff-wire-src{fill:var(--ff-accent)}
.g-ff .ff-dev{--u: 4.5;--pad: 9;--gap: 5.5;height:calc(var(--px) * var(--h))}
.g-ff .ff-dev.is-paint .ff-scr{animation:ffPaint .5s ease}
@keyframes ffPaint{0%{box-shadow:0 0 0 0 var(--a2-accent-border)}
to{box-shadow:0 0 0 calc(var(--px) * 6) transparent}
}
.g-ff .ff-scr{position:absolute;inset:0;border:1px solid var(--ff-frame);background:var(--ff-screen);overflow:hidden}
.g-ff .ff-tv .ff-scr{border-radius:calc(var(--px) * 3)}
.g-ff .ff-lap .ff-scr{border-radius:calc(var(--px) * 4) calc(var(--px) * 4) 0 0}
.g-ff .ff-tab .ff-scr{border-radius:calc(var(--px) * 8)}
.g-ff .ff-ph .ff-scr{border-radius:calc(var(--px) * 9)}
.g-ff .ff-w .ff-scr{border-radius:calc(var(--px) * 12)}
.g-ff .ff-tab{--u: 3.5;--pad: 9;--gap: 4.5}
.g-ff .ff-ph{--u: 3.5;--pad: 7;--gap: 4.5}
.g-ff .ff-w{--u: 3;--pad: 7;--gap: 3.5}
.g-ff .ff-dev i{display:block}
.g-ff .ff-tv__neck, .g-ff .ff-tv__base, .g-ff .ff-lap__base, .g-ff .ff-w__band, .g-ff .ff-w__crown, .g-ff .ff-ph__island{position:absolute;background:var(--ff-shell);border:1px solid var(--ff-frame)}
.g-ff .ff-tv__neck{left:50%;top:100%;width:calc(var(--px) * 2);height:calc(var(--px) * 7);transform:translate(-50%);border-top:none}
.g-ff .ff-tv__base{left:50%;top:calc(100% + var(--px) * 7);width:calc(var(--px) * 44);height:calc(var(--px) * 3);transform:translate(-50%);border-radius:calc(var(--px) * 2)}
.g-ff .ff-lap__base{left:calc(var(--px) * -8);top:100%;width:calc(100% + var(--px) * 16);height:calc(var(--px) * 8);border-radius:0 0 calc(var(--px) * 4) calc(var(--px) * 4)}
.g-ff .ff-lap__base:after{content:"";position:absolute;left:50%;top:0;width:calc(var(--px) * 22);height:calc(var(--px) * 2);transform:translate(-50%);background:var(--ff-frame);border-radius:0 0 2px 2px}
.g-ff .ff-ph__island{left:50%;top:calc(var(--px) * 5);width:calc(var(--px) * 14);height:calc(var(--px) * 3);transform:translate(-50%);border-radius:99px;background:var(--ff-frame);border:none;z-index:2}
.g-ff .ff-w__band{left:50%;width:calc(var(--px) * 22);height:calc(var(--px) * 9);transform:translate(-50%)}
.g-ff .ff-w__band--top{bottom:100%;border-bottom:none;border-radius:calc(var(--px) * 4) calc(var(--px) * 4) 0 0}
.g-ff .ff-w__band--bot{top:100%;border-top:none;border-radius:0 0 calc(var(--px) * 4) calc(var(--px) * 4)}
.g-ff .ff-w__crown{left:100%;top:calc(var(--px) * 14);width:calc(var(--px) * 3);height:calc(var(--px) * 9);border-left:none;border-radius:0 2px 2px 0}
.g-ff .ff-skel, .g-ff .ff-view{position:absolute;inset:0;padding:calc(var(--px) * var(--pad));display:flex;flex-direction:column;gap:calc(var(--px) * var(--gap));transition:opacity .32s ease,transform .32s ease}
.g-ff .ff-ph .ff-view, .g-ff .ff-ph .ff-skel{padding-top:calc(var(--px) * 12)}
.g-ff .ff-view{opacity:0;transform:translateY(calc(var(--px) * 3))}
.g-ff .ff-view.is-on{opacity:1;transform:none}
.g-ff .ff-dev.is-wait .ff-view.is-on{opacity:0}
.g-ff .ff-skel{justify-content:center;opacity:0}
.g-ff .ff-dev.is-wait .ff-skel{opacity:1}
.g-ff .ff-skel i{height:calc(var(--px) * var(--u));border-radius:1px;background:var(--ff-soft);opacity:.5;animation:ffSkel 1s ease-in-out infinite}
.g-ff .ff-skel i:nth-child(2){animation-delay:.15s}
.g-ff .ff-skel i:nth-child(3){animation-delay:.3s}
@keyframes ffSkel{50%{opacity:.18}
}
.g-ff .ff-view i{flex:0 0 auto}
.g-ff .ff-view .t{height:calc(var(--px) * var(--u));border-radius:1px;background:var(--ff-soft);opacity:.55}
.g-ff .ff-view .tb{border-radius:calc(var(--px) * 2);background:var(--ff-accent);opacity:.45}
.g-ff .ff-view .b{height:calc(var(--px) * var(--u) * 2.4);border-radius:calc(var(--px) * 1.5);background:var(--ff-accent);margin-top:auto}
.g-ff .ff-row{display:flex;gap:calc(var(--px) * var(--gap));flex:1;min-height:0}
.g-ff .ff-col{display:flex;flex-direction:column;gap:calc(var(--px) * var(--gap));flex:1;min-width:0}
.g-ff .ff-sb{display:flex;flex-direction:column;gap:calc(var(--px) * 5);width:24%;flex:0 0 auto;padding-right:calc(var(--px) * 5);border-right:1px solid var(--a2-border)}
.g-ff .ff-ch{display:flex;align-items:flex-end;gap:calc(var(--px) * 2);flex:1;min-height:0}
.g-ff .ff-ch i{flex:1 1 0;border-radius:1px 1px 0 0;background:var(--ff-accent);opacity:.7}
.g-ff .ff-ch i.hi{background:var(--ff-ink);opacity:1}
.g-ff .ff-op{display:flex;align-items:center;gap:calc(var(--px) * 3)}
.g-ff .ff-op .r{width:calc(var(--px) * var(--u) * 1.7);height:calc(var(--px) * var(--u) * 1.7);border-radius:50%;border:1px solid var(--ff-soft);opacity:.8}
.g-ff .ff-op.on .r{background:var(--ff-accent);border-color:var(--ff-accent);opacity:1}
.g-ff .ff-floor{position:absolute;left:0;right:0;top:calc(var(--px) * 362);height:1px;background:var(--ff-frame)}
.g-ff .ff-lbl{display:flex;flex-direction:column;align-items:center;gap:calc(var(--px) * 2);text-align:center;white-space:nowrap}
.g-ff .ff-lbl b{font-family:var(--a2-font-mono);font-size:max(7px,calc(var(--px) * 10.5));font-weight:700;letter-spacing:.12em;color:var(--ff-ink)}
@media(prefers-reduced-motion:reduce){.g-ff .ff-wire-pkt path, .g-ff .ff-caret, .g-ff .ff-skel i, .g-ff .ff-dev.is-paint .ff-scr{animation:none}
}
.g-ff .ff {
  width: min(100%, 990px);
}
</style>
