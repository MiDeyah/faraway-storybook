import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,W as n,c as r,f as i,l as a,o,s,u as c}from"./iframe-D1ztopZq.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),s(),t(),{expect:l,userEvent:u,waitFor:d}=__STORYBOOK_MODULE_TEST__,f={title:`Interaction patterns`,parameters:{world:`paper`}},p={"The Forest of Lost Colours":`colours`,"Mallow’s Missing Moon":`moon`,"Finch at the Fruit Market":`market`},m={args:{experience:`The Forest of Lost Colours`,saved:!1},argTypes:{experience:{control:`select`,options:Object.keys(p)},saved:{control:`boolean`}},parameters:{...c(760),docs:{...c(760).docs,description:{story:`The production module with the real content model. What to prepare stands above the fold and before Play. Play starts the fixture and turns the detail into the stage, as in the product. Escape, the close button and the backdrop leave it.`}}},render:({experience:e,saved:t})=>{let n=o(`<div class="sb-stack"><button class="btn" type="button">Details</button></div>`),i=n.querySelector(`button`),{open:a}=r({id:p[e],saved:t?[p[e]]:[]});return i.addEventListener(`click`,()=>a(i)),queueMicrotask(()=>i.click()),n},play:async({canvasElement:e,args:t})=>{let n=document.querySelector(`#experience-detail .xd-panel`);await d(()=>l(n).toHaveAccessibleName(t.experience)),await l(n.querySelector(`.xd-before`)).toBeVisible(),await l(e.closest(`#storybook-root`)??e).toHaveProperty(`inert`,!0),await u.keyboard(`{Escape}`),await d(()=>l(document.querySelector(`#experience-detail`).hidden).toBe(!0)),await l(document.activeElement).toHaveTextContent(`Details`),e.querySelector(`button`).click()}},h={parameters:{...c(760),controls:{disable:!0},docs:{...c(760).docs,description:{story:`The product page at an Atlas game: sources, review state and how to play, kept apart from released experiences.`}}},render:()=>i(`#atlas/gonggi`,{height:760})},g={parameters:{flush:!0,...c(820),controls:{disable:!0},docs:{...c(820).docs,description:{story:`Integration: the real page with its menu opened. “What would you like to do?” and five equal answers. Tab stays in the bar and the menu, Escape returns to the menu button.`}}},render:()=>i(`#today`,{height:820,press:[`#menu`]})},_={parameters:{flush:!0,...c(820),controls:{disable:!0},docs:{...c(820).docs,description:{story:`Integration: Today with its filter panel open. Categories are always visible; the age sits behind Filters and shows as a badge once chosen.`}}},render:()=>i(`#today`,{height:820,press:[`#today-filter-toggle`]})},v={parameters:{flush:!0,...c(820),controls:{disable:!0},docs:{...c(820).docs,description:{story:`Integration: My Faraway’s Settings on the shared layer. Export is a file on this device, not a backup; reset asks first.`}}},render:()=>i(`#my`,{height:820,seed:{saved:[`moon`],age:4,intention:`Discover a Sunday game`,rhythm:`Once a week`},press:[`.my-settings`]})},y={parameters:{flush:!0,...c(820),controls:{disable:!0},docs:{...c(820).docs,description:{story:`Integration: the intention editor. An idea to come back to, not a goal: no reminder, no streak, and it can be removed.`}}},render:()=>i(`#my`,{height:820,press:[`#route-my [data-my-intention]`]})},b={parameters:{controls:{disable:!0},docs:{description:{story:`The production map module (assets/atlas-map.js) with its five verified games. One radio group: Tab enters on the chosen game, the arrow keys move west and east. It never traps the page’s scroll.`}}},render:()=>{let e=o(`<div></div>`),{atlas:t}=window.FARAWAY,n=t.map.games.map(e=>t.activities.find(t=>t.id===e)).filter(e=>e?.map),r=window.FarawayAtlasMap.mount(e,{games:n,selected:t.map.selected,art:window.FarawayAtlasMap.art});return a(()=>r?.destroy?.()),e},play:async({canvasElement:e})=>{let t=()=>e.querySelector(`.atlas-spot[aria-checked=true]`),n=t().getAttribute(`aria-label`);t().focus(),await u.keyboard(`{ArrowRight}`),await d(()=>l(t().getAttribute(`aria-label`)).not.toBe(n))}},x={parameters:{controls:{disable:!0},docs:{description:{story:`What a search without a result says, and the ways on. Copy from the Atlas.`}}},render:()=>o(`<div class="app-empty ap-empty" style="width:min(100%,560px)"><p class="ts-h4">Nothing matches yet.</p><p>No game or activity matches your search and filters.</p><div class="ap-empty-actions"><button class="fw-chip" type="button">Clear search and filters</button></div></div>`)},S=[`ExperienceDetailOverlay`,`ResearchRecord`,`PortalNavigation`,`Filters`,`SettingsSheet`,`FamilyIntention`,`MapMarkersAndCard`,`NothingMatches`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { experience: 'The Forest of Lost Colours', saved: false },
  argTypes: { experience: { control: 'select', options: Object.keys(ids) }, saved: { control: 'boolean' } },
  parameters: { ...ownFrame(760), docs: { ...ownFrame(760).docs, description: { story: 'The production module with the real content model. What to prepare stands above the fold and before Play. Play starts the fixture and turns the detail into the stage, as in the product. Escape, the close button and the backdrop leave it.' } } },
  render: ({ experience, saved }) => {
    const box = html('<div class="sb-stack"><button class="btn" type="button">Details</button></div>');
    const open = box.querySelector('button');
    const { open: show } = mountDetail({ id: ids[experience], saved: saved ? [ids[experience]] : [] });
    open.addEventListener('click', () => show(open));
    queueMicrotask(() => open.click());
    return box;
  },
  play: async ({ canvasElement, args }) => {
    const panel = document.querySelector('#experience-detail .xd-panel');
    await waitFor(() => expect(panel).toHaveAccessibleName(args.experience));
    await expect(panel.querySelector('.xd-before')).toBeVisible();
    await expect(canvasElement.closest('#storybook-root') ?? canvasElement).toHaveProperty('inert', true);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(document.querySelector('#experience-detail').hidden).toBe(true));
    await expect(document.activeElement).toHaveTextContent('Details');
    canvasElement.querySelector('button').click();
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: { ...ownFrame(760), controls: { disable: true }, docs: { ...ownFrame(760).docs, description: { story: 'The product page at an Atlas game: sources, review state and how to play, kept apart from released experiences.' } } },
  render: () => product('#atlas/gonggi', { height: 760 }),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: { flush: true, ...ownFrame(820), controls: { disable: true }, docs: { ...ownFrame(820).docs, description: { story: 'Integration: the real page with its menu opened. “What would you like to do?” and five equal answers. Tab stays in the bar and the menu, Escape returns to the menu button.' } } },
  render: () => product('#today', { height: 820, press: ['#menu'] }),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: { flush: true, ...ownFrame(820), controls: { disable: true }, docs: { ...ownFrame(820).docs, description: { story: 'Integration: Today with its filter panel open. Categories are always visible; the age sits behind Filters and shows as a badge once chosen.' } } },
  render: () => product('#today', { height: 820, press: ['#today-filter-toggle'] }),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: { flush: true, ...ownFrame(820), controls: { disable: true }, docs: { ...ownFrame(820).docs, description: { story: 'Integration: My Faraway’s Settings on the shared layer. Export is a file on this device, not a backup; reset asks first.' } } },
  render: () => product('#my', { height: 820, seed: { saved: ['moon'], age: 4, intention: 'Discover a Sunday game', rhythm: 'Once a week' }, press: ['.my-settings'] }),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: { flush: true, ...ownFrame(820), controls: { disable: true }, docs: { ...ownFrame(820).docs, description: { story: 'Integration: the intention editor. An idea to come back to, not a goal: no reminder, no streak, and it can be removed.' } } },
  render: () => product('#my', { height: 820, press: ['#route-my [data-my-intention]'] }),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true }, docs: { description: { story: 'The production map module (assets/atlas-map.js) with its five verified games. One radio group: Tab enters on the chosen game, the arrow keys move west and east. It never traps the page’s scroll.' } } },
  render: () => {
    const root = html('<div></div>');
    const { atlas } = window.FARAWAY;
    const games = atlas.map.games.map((id) => atlas.activities.find((a) => a.id === id)).filter((a) => a?.map);
    const map = window.FarawayAtlasMap.mount(root, { games, selected: atlas.map.selected, art: window.FarawayAtlasMap.art });
    onCleanUp(() => map?.destroy?.());
    return root;
  },
  play: async ({ canvasElement }) => {
    const chosen = () => canvasElement.querySelector('.atlas-spot[aria-checked=true]');
    const before = chosen().getAttribute('aria-label');
    chosen().focus();
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(chosen().getAttribute('aria-label')).not.toBe(before));
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true }, docs: { description: { story: 'What a search without a result says, and the ways on. Copy from the Atlas.' } } },
  render: () => html('<div class="app-empty ap-empty" style="width:min(100%,560px)"><p class="ts-h4">Nothing matches yet.</p><p>No game or activity matches your search and filters.</p><div class="ap-empty-actions"><button class="fw-chip" type="button">Clear search and filters</button></div></div>'),
}`,...x.parameters?.docs?.source}}}})))()}C();export{m as ExperienceDetailOverlay,y as FamilyIntention,_ as Filters,b as MapMarkersAndCard,x as NothingMatches,g as PortalNavigation,h as ResearchRecord,v as SettingsSheet,S as __namedExportsOrder,f as default};