# Agent 3 — Place guide and offline directions

Build the detail page and downloadable directions for a Vue 3 + Vite demo of fictional outings from Siem Reap. Budget about 35 minutes. A traveler should be able to find the return meeting point on their phone after losing connectivity.

**Files you own:** `src/components/PlaceGuide.vue` with scoped styles and `src/routeCard.js`.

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

- [ ] Create a Vue component with a required object prop named `place`. Display the demo label, name, activity, whole-trip time, total cost per person, pickup, outward directions, and return instructions. Include a home link to `#/`.
- [ ] Export the named function `formatRouteCard(place)` from `src/routeCard.js`. Return plain text with the demo label and all visible trip details. Label the pickup and return instructions so a traveler can find them quickly.
- [ ] Wire a “Save directions” button to download the formatted text as UTF-8 in `<id>.txt`. Use the browser’s Blob and download APIs.

## Independent check

- [ ] Use a temporary local Vite entry named `preview-guide.html` at the project root. Mount the component directly with Vue’s `createApp(PlaceGuide, { place })` using the Lotus object above. This entry bypasses the application shell.
- [ ] Run `npm run dev` and open `/preview-guide.html`. Check the displayed fare, time, pickup, both legs, and home link. Download `lotus-pond.txt`, disconnect, and open the saved file. Confirm it identifies the route as fictional and gives the pond gate and 11:30 return.
- [ ] Remove your temporary entry and hand off the component and formatter with the result of the offline check.
