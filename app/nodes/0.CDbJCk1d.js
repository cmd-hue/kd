import {d as c, a as f} from "../chunks/dYWMaJKJ.js";
import {p as u, f as p, a as A, t as S, aQ as d, ac as h} from "../chunks/pw744FVa.js";
import {h as g} from "../chunks/Dq0kllTQ.js";
import {s as w} from "../chunks/CKWlps5w.js";
import {s as C, a as M} from "../chunks/1JA8cxd6.js";
import {t as b} from "../chunks/CDa4lw5q.js";
import {o as y} from "../chunks/XdK4OD_5.js";
const R = !0
  , v = !1
  , L = "always"
  , k = Object.freeze(Object.defineProperty({
    __proto__: null,
    prerender: R,
    ssr: v,
    trailingSlash: L
}, Symbol.toStringTag, {
    value: "Module"
}))
  , O = "" + new URL("https://cmd-hue.github.io/guide/app/assets/VCR_OSD.Ceif2qmb.ttf",import.meta.url).href
  , U = "" + new URL("https://cmd-hue.github.io/guide/app/assets/PrevueGrid.CCEG04aa.ttf",import.meta.url).href
  , G = "" + new URL("https://cmd-hue.github.io/guide/app/assets/PrevueList.BjKm_6b-.ttf",import.meta.url).href
  , x = "" + new URL("https://cmd-hue.github.io/guide/app/assets/GenericMobileSystem.CT4mp10V.ttf",import.meta.url).href
  , V = "" + new URL("https://cmd-hue.github.io/guide/app/assets/GenericMobileSystemO.a5GA2nfM.ttf",import.meta.url).href
  , B = "" + new URL("https://cmd-hue.github.io/guide/app/assets/GenericMobileSystemNuevo.Bf6rAlAx.ttf",import.meta.url).href
  , _ = "" + new URL("https://cmd-hue.github.io/guide/app/assets/GenericMobileSystemNuevoO.DB7xf42B.ttf",import.meta.url).href
  , E = "" + new URL("https://cmd-hue.github.io/guide/app/assets/Star4000.BStwWvC8.ttf",import.meta.url).href
  , I = "" + new URL("https://cmd-hue.github.io/guide/app/assets/Star4000_Large.CONM3z8V.ttf",import.meta.url).href
  , N = "" + new URL("https://cmd-hue.github.io/guide/app/assets/Star4000_Small.BLZTxXzL.ttf",import.meta.url).href
  , D = "" + new URL("https://cmd-hue.github.io/guide/app/assets/HomeVideo-Regular.CSTfzMlY.ttf",import.meta.url).href
  , $ = "" + new URL("https://cmd-hue.github.io/guide/app/assets/HomeVideo-Bold.hZ8UFGy3.ttf",import.meta.url).href
  , F = "" + new URL("https://cmd-hue.github.io/guide/app/assets/FontAwesome3.Ce2GFjO-.ttf",import.meta.url).href
  , H = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAAXNSR0IArs4c6QAAAHxJREFUSInd0EsKwCAMBNCJ9P5XTjetpFptjJNNA4IfmIcDAHqtlClmn4IUAFCt2XSk/iALsRWlIKW9YCMdwEZeASYyBFjIFGAgn8Au4gJ2EDcQRZaACLIMrCLH6EFEIrYPMOHbSlcRM7wD2OEPICP8DtPmTB1bET38H3MCzcs4C04Z7OgAAAAASUVORK5CYII=";
function J(s, t) {
    u(t, !0);
    const [a,n] = C()
      , l = () => M(b, "$tvState", a)
      , m = [{
        name: "VCR OSD Mono",
        url: O
    }, {
        name: "Prevue Grid",
        url: U
    }, {
        name: "Prevue List",
        url: G
    }, {
        name: "Generic Mobile System",
        url: x
    }, {
        name: "Generic Mobile System Outline",
        url: V
    }, {
        name: "Generic Mobile System Nuevo",
        url: B
    }, {
        name: "Generic Mobile System Nuevo Outline",
        url: _
    }, {
        name: "Star4000",
        url: E
    }, {
        name: "Star4000 Large",
        url: I
    }, {
        name: "Star4000 Small",
        url: N
    }, {
        name: "Home Video",
        url: D
    }, {
        name: "Home Video Bold",
        url: $
    }, {
        name: "Font Awesome 3",
        url: F
    }];
    y( () => {
        const e = document.createElement("style");
        m.forEach(r => {
            e.textContent += `
                @font-face {
                    font-family: '${r.name}';
                    src: url('${r.url}') format('truetype');
                }
            `
        }
        ),
        e.textContent += `
            .cursor-tvs {
                cursor: url('${H}'), auto;
            }
        `,
        document.head.appendChild(e),
        console.log("%cTelevision Simulator '99", 'color: #ffff00; font-family: "VCR OSD Mono", monospace; font-size: 32px; font-weight: bold; text-shadow: 0 0 5px black;'),
        console.log("%cZach Hall, 2017-2025", 'color: #00ff00; font-family: "VCR OSD Mono", monospace; font-size: 16px; font-weight: bold; text-shadow: 0 0 5px black;'),
        console.log("%cGet it at https://gcpw.art/tvs", 'font-family: "VCR OSD Mono", monospace; font-size: 16px; font-weight: bold; text-shadow: 0 0 5px black;')
    }
    );
    var o = c();
    g(e => {
        var d = {}
    console.log("Value of d:", d); // Add this line
    S( () => d.title = l().applicationTitle || "Television Simulator '99")
});
    var i = p(o);
    w(i, () => t.children ?? h),
    f(s, o),
    A(),
    n()
}
export {J as component, k as universal};
