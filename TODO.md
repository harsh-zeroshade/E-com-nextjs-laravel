# TODO - maison-eclat folder structure match

- [x] Create requested directories and files under:
  - app/{layout.jsx,page.jsx,collection/page.jsx,product/[slug]/page.jsx}
  - components/{layout,home,shop,product,cart,ui}
  - context/CartContext.jsx
  - data/{products.js,collections.js,navigation.js}
  - lib/{utils.js,motion.js,api.js}
  - public/ (kept existing placeholders)
  - tailwind.config.js (created)
  - jsconfig.json (ensured @/* alias)

- [ ] Update existing `app/layout.js` and `app/page.js` so Next uses the new `.jsx` routes
  - Decide: delete/replace old files or keep as-is if Next already prefers `.jsx`

- [x] Run `npm run build` and `npm run lint`


- [ ] Smoke test routes:
  - `/` (Home)
  - `/collection`
  - `/product/<slug>`

