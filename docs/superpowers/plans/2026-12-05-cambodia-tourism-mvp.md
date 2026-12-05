# Agent 1 — Mock destinations and navigation

Build the data and navigation for a mobile Vue 3 + Vite demo of three fictional outings from Siem Reap. Budget about 35 minutes for your assignment, then lead the integrated check. Agents 2 and 3 can begin their pages immediately.

**Files you own:** `src/data/places.js`, `src/App.vue`, and `index.html`.

## Mock data contract

Each place has eight string fields. Times cover the whole outing. Costs are totals for one person. Use this record for development and checks.

```json
{
  "id": "lotus-pond",
  "name": "Lotus Pond Walk",
  "activity": "Walk a short nature trail and watch birds",
  "totalTime": "2 hours",
  "totalCost": "US$8",
  "pickup": "Demo Welcome Kiosk",
  "outboundDirections": "Take the demo shuttle to the pond gate.",
  "returnDirections": "Meet the same shuttle at the pond gate at 11:30 for the ride back to the kiosk."
}
```

| ID | Name | Activity | Total time | Total cost |
|---|---|---|---|---|
| palm-loom | Palm Loom Workshop | Try weaving with a local artisan | 3 hours | US$12 |
| lotus-pond | Lotus Pond Walk | Walk a short nature trail and watch birds | 2 hours | US$8 |
| breakfast-garden | Village Breakfast Garden | Try a Khmer breakfast and see a cooking demonstration | 4 hours | US$15 |

Demo label to display verbatim: **Demo only · Fictional places, prices, and directions**.

## Implementation

- [ ] Export the three records as the named array `places` from `src/data/places.js`. Use the exact Lotus example. For the other two records, supply fictional pickup landmarks, outward directions, and a clear return meeting point and time.
- [ ] Set the HTML page title to “Cambodia Travel Discovery”. In `App.vue`, render `src/components/PlaceList.vue` with the prop `places` for an empty hash or `#/`. For `#/places/<id>`, find the record and pass it as `place` to `src/components/PlaceGuide.vue`. Read the hash on initial load and on hash changes so refresh, Back, and Forward work. Show a link to `#/` for unknown IDs and paths.
- [ ] Independently check the data from the project root with `node --input-type=module -e "import {places} from './src/data/places.js'; import assert from 'node:assert/strict'; assert.equal(places.length,3); assert.equal(new Set(places.map(p=>p.id)).size,3); assert.ok(places.every(p=>['id','name','activity','totalTime','totalCost','pickup','outboundDirections','returnDirections'].every(k=>typeof p[k]==='string' && p[k].trim()))); assert.match(places.find(p=>p.id==='lotus-pond').returnDirections,/11:30/)"`. A successful run exits with code zero.

## Integration after both pages arrive

- [ ] Run `npm run build`, then `npm run preview`. Open the homepage at phone width. With three hours and US$10, the traveler should be able to identify Lotus Pond Walk and open its guide.
- [ ] Refresh the guide, use Back, then open an unknown place URL. Verify each reaches the expected view.
- [ ] Download the Lotus text card and open it offline. Check the demo label, pond gate, and 11:30 return. Report the build result and any failed checks.

With two agents, take the homepage assignment as well. The other agent owns the guide and download.
