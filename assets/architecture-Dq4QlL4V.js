import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,P as n,a as r,j as i,o as a}from"./blocks-C0gCXF5S.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Start here/Architecture`}),`
`,(0,c.jsx)(n.h1,{id:`architecture`,children:`Architecture`}),`
`,(0,c.jsx)(n.p,{children:`The preview is static: HTML, CSS and classic scripts, no build. The system keeps that.`}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`File`}),(0,c.jsx)(n.th,{children:`What it holds`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`assets/ds/tokens.css`})}),(0,c.jsx)(n.td,{children:`every shared value: primitives, then semantics for the two worlds`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`assets/ds/foundation.css`})}),(0,c.jsxs)(n.td,{children:[`rules on bare elements, the content column, `,(0,c.jsx)(n.code,{children:`[hidden]`}),`, reduced motion`]})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`assets/base.css`})}),(0,c.jsx)(n.td,{children:`older page parts`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`assets/ds/components.css`})}),(0,c.jsx)(n.td,{children:`choice pill, text action, icon button, button, conversational call to action, action disc, listen pill`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`assets/ds/ui.js`})}),(0,c.jsxs)(n.td,{children:[`markup for parts several surfaces build: `,(0,c.jsx)(n.code,{children:`FarawayUI`})]})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`assets/ds/moments.js`})}),(0,c.jsx)(n.td,{children:`play controls in place, mirroring the one shared player`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`assets/ds/orb.js`})}),(0,c.jsx)(n.td,{children:`the orb’s five states and its level`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`assets/ds/layer.js`})}),(0,c.jsx)(n.td,{children:`what every modal needs: page lock, Tab trap, cancelling only one’s own motion`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`assets/experiences.js`})}),(0,c.jsx)(n.td,{children:`the prepared experiences’ copy and preparation over the real data`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`page sheets`}),(0,c.jsx)(n.td,{children:`composition of each page; they place shared parts, they do not redraw them`})]})]})]}),`
`,(0,c.jsx)(n.h2,{id:`use-a-part`,children:`Use a part`}),`
`,(0,c.jsxs)(n.p,{children:[`Load the files in `,(0,c.jsx)(n.code,{children:`index.html`}),`’s order, then:`]}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-js`,children:`// A card, filled from the real data
const experiences = createFarawayExperiences({data: FARAWAY, media: FARAWAY_MEDIA, isSaved});
list.innerHTML = experiences.card('moon', 'today');

// Its play control, over your player
const moments = createFarawayMoments({describe, read, toggle});
moments.register(list.querySelectorAll('[data-moment]'));
player.onChange(moments.sync);
`})}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-html`,children:`<!-- A listen pill: FarawayUI.mount() fills it in -->
<div data-fw-listen="atlas" data-label="Meet the Atlas" data-note="A short narrated introduction" class="fw-listen"></div>

<!-- The world everything inside belongs to -->
<section data-world="conversation">…</section>
`})}),`
`,(0,c.jsx)(n.h2,{id:`add-or-change`,children:`Add or change`}),`
`,(0,c.jsxs)(n.ol,{children:[`
`,(0,c.jsx)(n.li,{children:`Look for an existing part first. Two pages needing the same thing is a reason to share it; one is not.`}),`
`,(0,c.jsxs)(n.li,{children:[`Use semantic tokens (`,(0,c.jsx)(n.code,{children:`--action`}),`, `,(0,c.jsx)(n.code,{children:`--text-muted`}),`, `,(0,c.jsx)(n.code,{children:`--border-control`}),`). A new value goes into `,(0,c.jsx)(n.code,{children:`tokens.css`}),`, then `,(0,c.jsx)(n.code,{children:`npm run tokens`}),`.`]}),`
`,(0,c.jsxs)(n.li,{children:[`Put shared CSS into `,(0,c.jsx)(n.code,{children:`ds/components.css`}),` and shared markup into `,(0,c.jsx)(n.code,{children:`ds/ui.js`}),`. A page sheet may place or size a part.`]}),`
`,(0,c.jsx)(n.li,{children:`Write the story from the production part. If you are copying markup into a story, the part is not shared yet.`}),`
`,(0,c.jsxs)(n.li,{children:[`Run `,(0,c.jsx)(n.code,{children:`npm run test:storybook`}),` and the product’s own checks (`,(0,c.jsx)(n.code,{children:`npm run test:product`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,c.jsx)(n,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=n(),i(),a()})))()}l();export{s as default};