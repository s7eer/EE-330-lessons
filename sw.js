/* Keeps every page of the site on the device, so lessons open without a connection.
   The build fills in the version and the list of files. */
// one host may hold several sites like this one, each in a folder of its own
const SITE = "ee-platform " + new URL(self.registration.scope).pathname + " "
const CACHE = SITE + "741f5e05cd79"
const FILES = ["about.html","assets/KaTeX_AMS-Regular.BQhdFMY1.woff2","assets/KaTeX_Main-Bold.Cx986IdX.woff2","assets/KaTeX_Main-BoldItalic.DxDJ3AOS.woff2","assets/KaTeX_Main-Italic.NWA7e6Wa.woff2","assets/KaTeX_Main-Regular.B22Nviop.woff2","assets/KaTeX_Math-BoldItalic.CZnvNsCZ.woff2","assets/KaTeX_Math-Italic.t53AETM-.woff2","assets/KaTeX_Size1-Regular.mCD8mA8B.woff2","assets/KaTeX_Size2-Regular.Dy4dx90m.woff2","assets/KaTeX_Size3-Regular.gV2CO0n9.woff2","assets/KaTeX_Size4-Regular.Dl5lxZxV.woff2","assets/base.BEzoSFrA.js","assets/ee330-circuit-dark.7bf6812f.webp","assets/ee330-circuit-light.52597890.webp","assets/ee330-circuit.CsD4D26H.js","assets/ee330-connections-dark.200b629a.webp","assets/ee330-connections-light.189de898.webp","assets/ee330-connections.1ZkzFXUF.js","assets/ee330-construction-dark.c45b29a6.webp","assets/ee330-construction-light.dd1d1ad3.webp","assets/ee330-construction.DUOA5yKU.js","assets/ee330-cooling-dark.f804e986.webp","assets/ee330-cooling-light.1cf09a61.webp","assets/ee330-cooling.BAvzkbUf.js","assets/ee330-core-losses-dark.b807ee51.webp","assets/ee330-core-losses-light.6e8ca20c.webp","assets/ee330-core-losses.C7INhoYF.js","assets/ee330-efficiency-dark.5941f686.webp","assets/ee330-efficiency-light.9519fb07.webp","assets/ee330-efficiency.DJ5K48Cx.js","assets/ee330-equivalent-circuit-dark.42beb2c5.webp","assets/ee330-equivalent-circuit-light.3f2983ee.webp","assets/ee330-equivalent-circuit.Cs6ABYG9.js","assets/ee330-first-page.lXmxvtug.js","assets/ee330-flux-and-emf-dark.537b0672.webp","assets/ee330-flux-and-emf-light.611931f2.webp","assets/ee330-flux-and-emf.BYOGbrD4.js","assets/ee330-full-circuit-dark.4adeea08.webp","assets/ee330-full-circuit-light.81352b1a.webp","assets/ee330-full-circuit.EpwW_La0.js","assets/ee330-inside-dark.17cf063e.webp","assets/ee330-inside-light.5a5e0134.webp","assets/ee330-inside.Bh2z21-S.js","assets/ee330-line-and-phase-dark.ea7aae15.webp","assets/ee330-line-and-phase-light.6b302adb.webp","assets/ee330-line-and-phase.ZVT2IXUF.js","assets/ee330-load-seen-from-supply-dark.5efe3d7d.webp","assets/ee330-load-seen-from-supply-light.f7a0ca89.webp","assets/ee330-load-seen-from-supply.BWACQIIo.js","assets/ee330-maximum-torque-dark.3893f3b9.webp","assets/ee330-maximum-torque-light.0c247631.webp","assets/ee330-maximum-torque.Bn1QzZNR.js","assets/ee330-mix-1.0fb501eb.js","assets/ee330-mix-2.00d15e27.js","assets/ee330-mix-3.368f2671.js","assets/ee330-mix-4.a289ea16.js","assets/ee330-mix-5.56bb2360.js","assets/ee330-mix-6.eba0210c.js","assets/ee330-more-power-dark.93ea29e1.webp","assets/ee330-more-power-light.ad468103.webp","assets/ee330-more-power.ChC2MNZh.js","assets/ee330-motor-changes-dark.7d28954e.webp","assets/ee330-motor-changes-light.44fa5767.webp","assets/ee330-motor-changes.UFdPCS3j.js","assets/ee330-no-load-current-dark.ea2db059.webp","assets/ee330-no-load-current-light.995a0b48.webp","assets/ee330-no-load-current.D1T2nSg9.js","assets/ee330-no-start-dark.e3709d4a.webp","assets/ee330-no-start-light.be96367c.webp","assets/ee330-no-start.CletQQwj.js","assets/ee330-one-winding-dark.4d076ba6.webp","assets/ee330-one-winding-light.2270dabe.webp","assets/ee330-one-winding.YBeWM--5.js","assets/ee330-open-delta-dark.fe643fab.webp","assets/ee330-open-delta-light.99dc9374.webp","assets/ee330-open-delta.Du1gY5Pz.js","assets/ee330-parallel-dark.fff021d6.webp","assets/ee330-parallel-light.30440baf.webp","assets/ee330-parallel.C7xXtkoi.js","assets/ee330-per-unit-dark.346227d0.webp","assets/ee330-per-unit-light.596af431.webp","assets/ee330-per-unit.DMRYDhm6.js","assets/ee330-phasor-table-dark.ef981b78.webp","assets/ee330-phasor-table-light.5afd10fd.webp","assets/ee330-phasor-table.CWz36xaE.js","assets/ee330-power-flow-dark.b6642872.webp","assets/ee330-power-flow-light.ed341b32.webp","assets/ee330-power-flow.CJeoEQJf.js","assets/ee330-ratios-dots-power-dark.8690b81e.webp","assets/ee330-ratios-dots-power-light.38c66cfc.webp","assets/ee330-ratios-dots-power.BWFXZYFD.js","assets/ee330-real-transformer-dark.9fad9e7e.webp","assets/ee330-real-transformer-light.8c7f17be.webp","assets/ee330-real-transformer.BaH2CTP4.js","assets/ee330-reconnecting-dark.4bbdc4e7.webp","assets/ee330-reconnecting-light.fd10c0e1.webp","assets/ee330-reconnecting.g01ZsEYE.js","assets/ee330-rotating-field-dark.896842dd.webp","assets/ee330-rotating-field-light.5d619d28.webp","assets/ee330-rotating-field.H-IsJoK0.js","assets/ee330-rotor-starts-dark.506917f3.webp","assets/ee330-rotor-starts-light.6b8a6fc3.webp","assets/ee330-rotor-starts.DXlUX83f.js","assets/ee330-sequence-dark.b9b170b8.webp","assets/ee330-sequence-light.ee4fb583.webp","assets/ee330-sequence.wCw7ujeH.js","assets/ee330-single-phase-start-dark.245065bd.webp","assets/ee330-single-phase-start-light.7e3f4044.webp","assets/ee330-single-phase-start.Cd_4x0us.js","assets/ee330-slip-dark.c802894d.webp","assets/ee330-slip-light.b5834704.webp","assets/ee330-slip.uyETxMD-.js","assets/ee330-solving-a-motor-dark.e51ae772.webp","assets/ee330-solving-a-motor-light.0bc49948.webp","assets/ee330-solving-a-motor.G22i8SO4.js","assets/ee330-speed-control-dark.1c686328.webp","assets/ee330-speed-control-light.4b8d94bc.webp","assets/ee330-speed-control.D2fP-Sch.js","assets/ee330-starting-dark.5cf9b9f0.webp","assets/ee330-starting-light.ffeca82d.webp","assets/ee330-starting.GCHZJolB.js","assets/ee330-stator-windings-dark.943dfc5c.webp","assets/ee330-stator-windings-light.ea58e539.webp","assets/ee330-stator-windings.CWSZzaBr.js","assets/ee330-synchronous-speed-dark.6878d15a.webp","assets/ee330-synchronous-speed-light.eb1d57ce.webp","assets/ee330-synchronous-speed.BQgHEB88.js","assets/ee330-tests-dark.14c34e16.webp","assets/ee330-tests-light.d4483b45.webp","assets/ee330-tests.BKJXYcDz.js","assets/ee330-thirty-degrees-dark.a4af10d2.webp","assets/ee330-thirty-degrees-light.a76d5188.webp","assets/ee330-thirty-degrees.BNDYxCUA.js","assets/ee330-three-phase-cores-dark.8b08f993.webp","assets/ee330-three-phase-cores-light.f28e5b3b.webp","assets/ee330-three-phase-cores.BGh07Vh4.js","assets/ee330-torque-speed-dark.ffaa9ad7.webp","assets/ee330-torque-speed-light.23f01e3d.webp","assets/ee330-torque-speed.IyBXMG4L.js","assets/ee330-two-rotors-dark.b075b17e.webp","assets/ee330-two-rotors-light.db85b37b.webp","assets/ee330-two-rotors.DQka4iFj.js","assets/ee330-voltage-regulation-dark.f223655a.webp","assets/ee330-voltage-regulation-light.2d1d4773.webp","assets/ee330-voltage-regulation.gQHNutWj.js","assets/ee330-what-changes-dark.0a73ba33.webp","assets/ee330-what-changes-light.815a1a2c.webp","assets/ee330-what-changes.CUS3jXId.js","assets/ee330-why-transformers-dark.42c7684a.webp","assets/ee330-why-transformers-light.a83b6e22.webp","assets/ee330-why-transformers.Bi0niu80.js","assets/ibm-plex-sans-greek-400-normal._efipK4i.woff2","assets/ibm-plex-sans-greek-600-normal.DzTrcv_p.woff2","assets/ibm-plex-sans-latin-400-italic.CZTNEAuW.woff2","assets/ibm-plex-sans-latin-400-normal.CDDApCn2.woff2","assets/ibm-plex-sans-latin-600-normal.CuJfVYMP.woff2","assets/site.Dv257nUY.css","ee330/circuit.html","ee330/connections.html","ee330/construction.html","ee330/cooling.html","ee330/core-losses.html","ee330/efficiency.html","ee330/equivalent-circuit.html","ee330/figures.html","ee330/flux-and-emf.html","ee330/formulas.html","ee330/full-circuit.html","ee330/index.html","ee330/inside.html","ee330/line-and-phase.html","ee330/load-seen-from-supply.html","ee330/maximum-torque.html","ee330/more-power.html","ee330/motor-changes.html","ee330/no-load-current.html","ee330/no-start.html","ee330/one-winding.html","ee330/open-delta.html","ee330/parallel.html","ee330/per-unit.html","ee330/phasor-table.html","ee330/power-flow.html","ee330/practice.html","ee330/ratios-dots-power.html","ee330/real-transformer.html","ee330/reconnecting.html","ee330/rotating-field.html","ee330/rotor-starts.html","ee330/sequence.html","ee330/single-phase-start.html","ee330/slip.html","ee330/solving-a-motor.html","ee330/speed-control.html","ee330/starting.html","ee330/stator-windings.html","ee330/synchronous-speed.html","ee330/terms.html","ee330/tests.html","ee330/theory.html","ee330/thirty-degrees.html","ee330/three-phase-cores.html","ee330/torque-speed.html","ee330/two-rotors.html","ee330/voltage-regulation.html","ee330/what-changes.html","ee330/why-transformers.html","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","index.html","licences.txt","manifest.webmanifest"]
/** how long a page may take before the stored one is shown, in milliseconds */
const PATIENCE = 3000

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE)
      // files that did not change since the last version are taken from the old store, not from the network
      const before = await caches.keys()
      await Promise.all(
        FILES.map(async (file) => {
          const url = new URL(file, self.registration.scope).href
          if (/assets\//.test(file)) {
            for (const name of before) {
              const old = name !== CACHE && (await (await caches.open(name)).match(url))
              if (old) return cache.put(url, old)
            }
          }
          const answer = await fetch(url, { cache: "no-cache" })
          // IIS refuses these types until somebody adds them, and the lessons do not need them
          if (!answer.ok && /\.(webmanifest|webp)$/.test(file)) return
          if (!answer.ok) throw new Error(file)
          // a host may send the browser on from core-losses.html to core-losses. Such an answer cannot be used for a page
          // later, but a copy of it can
          return cache.put(url, answer.redirected ? new Response(answer.body, answer) : answer)
        })
      )
      await self.skipWaiting()
    })()
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) if (name.startsWith(SITE) && name !== CACHE) await caches.delete(name)
      await self.clients.claim()
    })()
  )
})

self.addEventListener("fetch", (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== "GET" || url.origin !== location.origin || !url.href.startsWith(self.registration.scope))
    return
  const key = url.origin + url.pathname + (url.pathname.endsWith("/") ? "index.html" : "")
  const stored = async () => {
    const cache = await caches.open(CACHE)
    return (await cache.match(key)) ?? cache.match(key + ".html")
  }
  // Files other than pages carry their version in the name
  event.respondWith(
    request.mode === "navigate" ? newest(request, stored) : stored().then((answer) => answer ?? fetch(request))
  )
})

/** the newest page, or the stored one when the host does not answer in time, answers with an error, or is not there */
async function newest(request, stored) {
  const answer = fetch(request)
  const kept = await stored()
  if (!kept) return answer
  const late = new Promise((done) => setTimeout(done, PATIENCE, kept))
  return Promise.race([answer.then((a) => (a.status < 500 ? a : kept)).catch(() => kept), late])
}
