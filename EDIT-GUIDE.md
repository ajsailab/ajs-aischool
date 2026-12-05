# AJS AI School website: how to edit it

## Open the website
Double-click **index.html**. It opens in Chrome or Edge and works offline. Everything it needs is in this folder, so keep the folder together.

## Where things are

| What | Where |
|---|---|
| All text, prices, links, projects | `js/content.js` ← **the only file you normally edit** |
| Homepage video | `assets/hero/lift.mp4` |
| Logo / portrait | `assets/logo/`, `assets/portrait/` |
| Project images and video posters | `assets/works/` |
| Project videos | `assets/videos/` |
| Colors and fonts | top of `css/style.css` (`--lime` changes the whole theme) |

Open `js/content.js` in Notepad or VS Code, change it, save, and refresh the browser.

## Common edits

**Change a course price**: find `price: '₹499',` and change the number. Keep the quotes and the comma.

**Change a project name**: find its `title: '...'` (and `client: '...'`) under `works`.

**Remove a project**: delete its whole `{ ... },` block.

**Reorder projects**: cut and paste the `{ ... },` blocks. The first one shows first.

**Add an image project**
1. Put the image in `assets/works/` (for example `new-poster.jpg`; JPG, PNG or WebP all work).
2. Add a line inside `items: [ ... ]`:
```js
{ title: 'New Poster', client: 'Client Name', category: 'Ads', type: 'image', shape: 'tall',
  src: 'assets/works/new-poster.jpg' },
```

**Add a video project**
1. Put the video in `assets/videos/` (MP4, ideally under 10 MB; use HandBrake's "Web" preset to shrink big files).
2. Put a still frame image in `assets/works/` to use as its poster.
3. Add:
```js
{ title: 'New Ad', client: 'Client Name', category: 'Ads', type: 'video', shape: 'tall',
  src: 'assets/videos/new-ad.mp4', preview: 'assets/videos/new-ad.mp4', poster: 'assets/works/new-ad.jpg' },
```
`preview` is the silent loop that plays on the card. You can point it at the same file, but a short 5–6 second clip loads faster.

**Shapes**: `'tall'` = vertical reels and posters, `'wide'` = 16:9 videos.
**Categories**: must match one of the filter names: `'Ads'`, `'Films'`, `'Brand'`, `'Motion'`. You can rename or add filters in the `filters:` line too.

**Change the course topics**: edit the `chips: [...]` list for each course.

**Change WhatsApp / email / Instagram**: edit the `contact:` block at the top. The site updates every button automatically. Enroll buttons open WhatsApp with a message naming the course, and you can change that message in `whatsappMessage`.

## Putting it online
Upload the whole folder (with `index.html` at the top) to any static host. Netlify Drop is easiest: drag the folder onto app.netlify.com/drop. Vercel, GitHub Pages and Hostinger also work.

## If something breaks
Usually a missing quote `'` or comma `,` in `content.js`. Press **F12** in the browser and open **Console** to see the line number.
