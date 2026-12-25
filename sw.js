/* Keeps every page of the site on the device, so lessons open without a connection.
   The build fills in the version and the list of files. */
// one host may hold several sites like this one, each in a folder of its own
const SITE = "ee-platform " + new URL(self.registration.scope).pathname + " "
const CACHE = SITE + "42f70de5526b"
const FILES = ["about.html","assets/KaTeX_AMS-Regular.BQhdFMY1.woff2","assets/KaTeX_Main-Bold.Cx986IdX.woff2","assets/KaTeX_Main-BoldItalic.DxDJ3AOS.woff2","assets/KaTeX_Main-Italic.NWA7e6Wa.woff2","assets/KaTeX_Main-Regular.B22Nviop.woff2","assets/KaTeX_Math-BoldItalic.CZnvNsCZ.woff2","assets/KaTeX_Math-Italic.t53AETM-.woff2","assets/KaTeX_Size1-Regular.mCD8mA8B.woff2","assets/KaTeX_Size2-Regular.Dy4dx90m.woff2","assets/KaTeX_Size3-Regular.gV2CO0n9.woff2","assets/KaTeX_Size4-Regular.Dl5lxZxV.woff2","assets/base.BfspmS4w.js","assets/ee330-circuit.BXRqZWiR.js","assets/ee330-connections.DgEBsoCU.js","assets/ee330-construction.CgrSDoAa.js","assets/ee330-cooling.DXYLbGG9.js","assets/ee330-core-losses.uYjSsgPU.js","assets/ee330-efficiency.DDLMy097.js","assets/ee330-equivalent-circuit.D38p9p09.js","assets/ee330-flux-and-emf.CsHHfse0.js","assets/ee330-full-circuit.layy4i-Z.js","assets/ee330-inside.CmiNxGrJ.js","assets/ee330-line-and-phase.Dynh50yH.js","assets/ee330-load-seen-from-supply.CWhlKohq.js","assets/ee330-maximum-torque.5EMYKNas.js","assets/ee330-more-power.BK6_FuUT.js","assets/ee330-motor-changes.DiGS9ynB.js","assets/ee330-no-load-current.LkhPPiqB.js","assets/ee330-no-start.BFN85Fuf.js","assets/ee330-one-winding.D1WHU67m.js","assets/ee330-open-delta.C0VcyXGO.js","assets/ee330-parallel.OKW6sOgQ.js","assets/ee330-per-unit.DvXfsyMx.js","assets/ee330-phasor-table.D0Xq5zlG.js","assets/ee330-power-flow.BudbQsCz.js","assets/ee330-ratios-dots-power.DJdjiaGM.js","assets/ee330-real-transformer.BWNbCrLj.js","assets/ee330-reconnecting.Bq0qsAKF.js","assets/ee330-rotating-field.CuUAO2h2.js","assets/ee330-rotor-starts.8E_mvmmQ.js","assets/ee330-sequence.n8Ujs7ji.js","assets/ee330-single-phase-start.BFrvWwzp.js","assets/ee330-slip.ukyCM1jY.js","assets/ee330-solving-a-motor.nuz18MzR.js","assets/ee330-speed-control.C43cBe58.js","assets/ee330-starting.iui7kug3.js","assets/ee330-stator-windings.BpJNp6pq.js","assets/ee330-synchronous-speed.BNLTsEtZ.js","assets/ee330-tests.UEbV9Ixd.js","assets/ee330-thirty-degrees.eK6zZLEV.js","assets/ee330-three-phase-cores.Bru1Jcxy.js","assets/ee330-torque-speed.Ch0MU0dx.js","assets/ee330-two-rotors.DrZEYFRP.js","assets/ee330-voltage-regulation.tySko7E4.js","assets/ee330-what-changes.CvRYbJMF.js","assets/ee330-why-transformers.A_trFHUZ.js","assets/ibm-plex-sans-greek-400-normal._efipK4i.woff2","assets/ibm-plex-sans-greek-600-normal.DzTrcv_p.woff2","assets/ibm-plex-sans-latin-400-italic.CZTNEAuW.woff2","assets/ibm-plex-sans-latin-400-normal.CDDApCn2.woff2","assets/ibm-plex-sans-latin-600-normal.CuJfVYMP.woff2","assets/site.BpqDszR0.css","ee330/circuit.html","ee330/connections.html","ee330/construction.html","ee330/cooling.html","ee330/core-losses.html","ee330/efficiency.html","ee330/equivalent-circuit.html","ee330/flux-and-emf.html","ee330/formulas.html","ee330/full-circuit.html","ee330/index.html","ee330/inside.html","ee330/line-and-phase.html","ee330/load-seen-from-supply.html","ee330/maximum-torque.html","ee330/more-power.html","ee330/motor-changes.html","ee330/no-load-current.html","ee330/no-start.html","ee330/one-winding.html","ee330/open-delta.html","ee330/parallel.html","ee330/per-unit.html","ee330/phasor-table.html","ee330/power-flow.html","ee330/ratios-dots-power.html","ee330/real-transformer.html","ee330/reconnecting.html","ee330/rotating-field.html","ee330/rotor-starts.html","ee330/sequence.html","ee330/single-phase-start.html","ee330/slip.html","ee330/solving-a-motor.html","ee330/speed-control.html","ee330/starting.html","ee330/stator-windings.html","ee330/synchronous-speed.html","ee330/terms.html","ee330/tests.html","ee330/thirty-degrees.html","ee330/three-phase-cores.html","ee330/torque-speed.html","ee330/two-rotors.html","ee330/voltage-regulation.html","ee330/what-changes.html","ee330/why-transformers.html","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","index.html","licences.txt","manifest.webmanifest"]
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
          // IIS refuses this file until somebody adds its type, and the lessons do not need it
          if (!answer.ok && file === "manifest.webmanifest") return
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
