/* Keeps every page of the site on the device, so lessons open without a connection.
   The build fills in the version and the list of files. */
// one host may hold several sites like this one, each in a folder of its own
const SITE = "ee-platform " + new URL(self.registration.scope).pathname + " "
const CACHE = SITE + "fa108c5c1338"
const FILES = ["about.html","assets/KaTeX_AMS-Regular.BQhdFMY1.woff2","assets/KaTeX_Main-Bold.Cx986IdX.woff2","assets/KaTeX_Main-BoldItalic.DxDJ3AOS.woff2","assets/KaTeX_Main-Italic.NWA7e6Wa.woff2","assets/KaTeX_Main-Regular.B22Nviop.woff2","assets/KaTeX_Math-BoldItalic.CZnvNsCZ.woff2","assets/KaTeX_Math-Italic.t53AETM-.woff2","assets/KaTeX_Size1-Regular.mCD8mA8B.woff2","assets/KaTeX_Size2-Regular.Dy4dx90m.woff2","assets/KaTeX_Size3-Regular.gV2CO0n9.woff2","assets/KaTeX_Size4-Regular.Dl5lxZxV.woff2","assets/base.CLyz6qes.js","assets/ee330-circuit-dark.398668e7.webp","assets/ee330-circuit-light.34809726.webp","assets/ee330-circuit.BXRqZWiR.js","assets/ee330-connections-dark.93a749ce.webp","assets/ee330-connections-light.71a69eb7.webp","assets/ee330-connections.DgEBsoCU.js","assets/ee330-construction-dark.fda0d5f7.webp","assets/ee330-construction-light.c9c84afb.webp","assets/ee330-construction.CgrSDoAa.js","assets/ee330-cooling-dark.5f219b20.webp","assets/ee330-cooling-light.ea976d78.webp","assets/ee330-cooling.DXYLbGG9.js","assets/ee330-core-losses-dark.7fb03ca9.webp","assets/ee330-core-losses-light.3407e30f.webp","assets/ee330-core-losses.uYjSsgPU.js","assets/ee330-efficiency-dark.402c912d.webp","assets/ee330-efficiency-light.66dc4c97.webp","assets/ee330-efficiency.xmsvr5LT.js","assets/ee330-equivalent-circuit-dark.e15f2895.webp","assets/ee330-equivalent-circuit-light.2b10af2a.webp","assets/ee330-equivalent-circuit.D38p9p09.js","assets/ee330-flux-and-emf-dark.a476d22a.webp","assets/ee330-flux-and-emf-light.fa1c0552.webp","assets/ee330-flux-and-emf.CsHHfse0.js","assets/ee330-full-circuit-dark.f68d8cc5.webp","assets/ee330-full-circuit-light.d90374db.webp","assets/ee330-full-circuit.BCHPwTMJ.js","assets/ee330-inside-dark.0718faff.webp","assets/ee330-inside-light.22844c32.webp","assets/ee330-inside.BBtw9Pps.js","assets/ee330-line-and-phase-dark.6122a32c.webp","assets/ee330-line-and-phase-light.77772b2a.webp","assets/ee330-line-and-phase.Dynh50yH.js","assets/ee330-load-seen-from-supply-dark.54920af9.webp","assets/ee330-load-seen-from-supply-light.0df3ed39.webp","assets/ee330-load-seen-from-supply.CWhlKohq.js","assets/ee330-maximum-torque-dark.e1d8cef8.webp","assets/ee330-maximum-torque-light.eb861976.webp","assets/ee330-maximum-torque.5EMYKNas.js","assets/ee330-more-power-dark.8b805d83.webp","assets/ee330-more-power-light.0e756cf6.webp","assets/ee330-more-power.BK6_FuUT.js","assets/ee330-motor-changes-dark.5eda4e04.webp","assets/ee330-motor-changes-light.2311caca.webp","assets/ee330-motor-changes.DiGS9ynB.js","assets/ee330-no-load-current-dark.f0c152e0.webp","assets/ee330-no-load-current-light.dc660d6b.webp","assets/ee330-no-load-current.vbxnzuxF.js","assets/ee330-no-start-dark.60145e12.webp","assets/ee330-no-start-light.0e37969a.webp","assets/ee330-no-start.BFN85Fuf.js","assets/ee330-one-winding-dark.07bf2a52.webp","assets/ee330-one-winding-light.e9072fbe.webp","assets/ee330-one-winding.D1WHU67m.js","assets/ee330-open-delta-dark.1017cd7e.webp","assets/ee330-open-delta-light.ddda17cf.webp","assets/ee330-open-delta.C0VcyXGO.js","assets/ee330-parallel-dark.c8853334.webp","assets/ee330-parallel-light.4356bf7e.webp","assets/ee330-parallel.D8fmXVsM.js","assets/ee330-per-unit-dark.02e18cd8.webp","assets/ee330-per-unit-light.56c6296f.webp","assets/ee330-per-unit.DvXfsyMx.js","assets/ee330-phasor-table-dark.88471e55.webp","assets/ee330-phasor-table-light.99a62c9d.webp","assets/ee330-phasor-table.Cw2rbwAK.js","assets/ee330-power-flow-dark.45e0267d.webp","assets/ee330-power-flow-light.48e2a933.webp","assets/ee330-power-flow.BudbQsCz.js","assets/ee330-ratios-dots-power-dark.caa07136.webp","assets/ee330-ratios-dots-power-light.0f72ec99.webp","assets/ee330-ratios-dots-power.DJdjiaGM.js","assets/ee330-real-transformer-dark.bd448b2f.webp","assets/ee330-real-transformer-light.93f47f29.webp","assets/ee330-real-transformer.BWNbCrLj.js","assets/ee330-reconnecting-dark.64ffd345.webp","assets/ee330-reconnecting-light.3f7f34ee.webp","assets/ee330-reconnecting.CVk8NRBH.js","assets/ee330-rotating-field-dark.438c20d4.webp","assets/ee330-rotating-field-light.93b1b937.webp","assets/ee330-rotating-field.CuUAO2h2.js","assets/ee330-rotor-starts-dark.a9fc873a.webp","assets/ee330-rotor-starts-light.fc70f703.webp","assets/ee330-rotor-starts.8E_mvmmQ.js","assets/ee330-sequence-dark.f853132a.webp","assets/ee330-sequence-light.f80fce52.webp","assets/ee330-sequence.n8Ujs7ji.js","assets/ee330-single-phase-start-dark.d346ea2d.webp","assets/ee330-single-phase-start-light.b46bc37b.webp","assets/ee330-single-phase-start.BFrvWwzp.js","assets/ee330-slip-dark.3314f5d3.webp","assets/ee330-slip-light.d6ea5847.webp","assets/ee330-slip.ukyCM1jY.js","assets/ee330-solving-a-motor-dark.436febb5.webp","assets/ee330-solving-a-motor-light.669b4cd6.webp","assets/ee330-solving-a-motor.nuz18MzR.js","assets/ee330-speed-control-dark.34939bb5.webp","assets/ee330-speed-control-light.d93b8efa.webp","assets/ee330-speed-control.C43cBe58.js","assets/ee330-starting-dark.2d0ce91f.webp","assets/ee330-starting-light.9c2a1298.webp","assets/ee330-starting.iui7kug3.js","assets/ee330-stator-windings-dark.e7e33d94.webp","assets/ee330-stator-windings-light.35539f76.webp","assets/ee330-stator-windings.CKXUdeaX.js","assets/ee330-synchronous-speed-dark.899faef6.webp","assets/ee330-synchronous-speed-light.e6c4acf3.webp","assets/ee330-synchronous-speed.BNLTsEtZ.js","assets/ee330-tests-dark.fc6bfd65.webp","assets/ee330-tests-light.f697d1f8.webp","assets/ee330-tests.UEbV9Ixd.js","assets/ee330-thirty-degrees-dark.b6707e4c.webp","assets/ee330-thirty-degrees-light.cfac5fdf.webp","assets/ee330-thirty-degrees.eK6zZLEV.js","assets/ee330-three-phase-cores-dark.5cbf13af.webp","assets/ee330-three-phase-cores-light.ef189ce2.webp","assets/ee330-three-phase-cores.Bru1Jcxy.js","assets/ee330-torque-speed-dark.2035a27b.webp","assets/ee330-torque-speed-light.524d612f.webp","assets/ee330-torque-speed.Ch0MU0dx.js","assets/ee330-two-rotors-dark.8a33c8da.webp","assets/ee330-two-rotors-light.0946ec0b.webp","assets/ee330-two-rotors.DrZEYFRP.js","assets/ee330-voltage-regulation-dark.4639c8f3.webp","assets/ee330-voltage-regulation-light.6b103262.webp","assets/ee330-voltage-regulation.B2lIYW0u.js","assets/ee330-what-changes-dark.cbb8cb9c.webp","assets/ee330-what-changes-light.45f6ecfb.webp","assets/ee330-what-changes.Bsn0IwoN.js","assets/ee330-why-transformers-dark.7abf43f8.webp","assets/ee330-why-transformers-light.4a8c3f80.webp","assets/ee330-why-transformers.A_trFHUZ.js","assets/ibm-plex-sans-greek-400-normal._efipK4i.woff2","assets/ibm-plex-sans-greek-600-normal.DzTrcv_p.woff2","assets/ibm-plex-sans-latin-400-italic.CZTNEAuW.woff2","assets/ibm-plex-sans-latin-400-normal.CDDApCn2.woff2","assets/ibm-plex-sans-latin-600-normal.CuJfVYMP.woff2","assets/site.BGEnb6Je.css","ee330/circuit.html","ee330/connections.html","ee330/construction.html","ee330/cooling.html","ee330/core-losses.html","ee330/efficiency.html","ee330/equivalent-circuit.html","ee330/flux-and-emf.html","ee330/formulas.html","ee330/full-circuit.html","ee330/index.html","ee330/inside.html","ee330/line-and-phase.html","ee330/load-seen-from-supply.html","ee330/maximum-torque.html","ee330/more-power.html","ee330/motor-changes.html","ee330/no-load-current.html","ee330/no-start.html","ee330/one-winding.html","ee330/open-delta.html","ee330/parallel.html","ee330/per-unit.html","ee330/phasor-table.html","ee330/power-flow.html","ee330/ratios-dots-power.html","ee330/real-transformer.html","ee330/reconnecting.html","ee330/rotating-field.html","ee330/rotor-starts.html","ee330/sequence.html","ee330/single-phase-start.html","ee330/slip.html","ee330/solving-a-motor.html","ee330/speed-control.html","ee330/starting.html","ee330/stator-windings.html","ee330/synchronous-speed.html","ee330/terms.html","ee330/tests.html","ee330/theory.html","ee330/thirty-degrees.html","ee330/three-phase-cores.html","ee330/torque-speed.html","ee330/two-rotors.html","ee330/voltage-regulation.html","ee330/what-changes.html","ee330/why-transformers.html","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","index.html","licences.txt","manifest.webmanifest"]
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
