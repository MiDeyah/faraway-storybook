import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,P as n,a as r,j as i,o as a}from"./blocks-C0gCXF5S.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Motion/Rules`}),`
`,(0,c.jsx)(n.h1,{id:`motion`,children:`Motion`}),`
`,(0,c.jsx)(n.p,{children:`Motion explains where something came from, or answers a press. It never asks for attention.`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`One curve`}),` for what arrives (`,(0,c.jsx)(n.code,{children:`--ease-out`}),`), shorter on the way out. No bounce.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Sections`}),` arrive once as they are reached (`,(0,c.jsx)(n.code,{children:`motion.js`}),`). Their content is there without it.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`The sun marker`}),` is drawn once after its line has arrived. The `,(0,c.jsx)(n.strong,{children:`crayon line`}),` is drawn on hover and focus.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Layers grow from what opened them`}),`: the detail from its card, the conversation from the orb, and back again.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`The tour`}),` moves the page only while Follow along is on. Scrolling, an anchor or a choice lets go at once; the voice goes on.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`The orb`}),` breathes over 9 seconds and turns in 120. The `,(0,c.jsx)(n.strong,{children:`stage`}),` does neither: no visualiser, no breathing picture.`]}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`who-owns-what`,children:`Who owns what`}),`
`,(0,c.jsxs)(n.p,{children:[`A part cancels only the motion it started: `,(0,c.jsx)(n.code,{children:`FarawayLayer.cancelOwned(root)`}),`. Cancelling everything inside an element also kills its CSS animations for good; that once froze the orb. Opening and closing move the container, states move the layers inside it, so two transforms never compete.`]}),`
`,(0,c.jsx)(n.h2,{id:`when-nobody-looks`,children:`When nobody looks`}),`
`,(0,c.jsx)(n.p,{children:`Ambient motion pauses off screen, behind a layer and in a background tab. It is paused, not removed, so it goes on from the same frame.`}),`
`,(0,c.jsx)(n.h2,{id:`reduced-motion`,children:`Reduced motion`}),`
`,(0,c.jsx)(n.p,{children:`Nothing travels, breathes or turns. Colours, focus and state still change. The tour jumps instead of gliding, layers fade briefly.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,c.jsx)(n,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=n(),i(),a()})))()}l();export{s as default};