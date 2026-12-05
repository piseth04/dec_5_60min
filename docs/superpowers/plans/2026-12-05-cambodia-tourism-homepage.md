# Agent 2 — Discovery homepage

Build the mobile comparison page for a Vue 3 + Vite demo of three fictional outings from Siem Reap. Budget about 35 minutes. A traveler should be able to choose an outing given three hours and US$10.

**File you own:** `src/components/PlaceList.vue`, including its scoped styles. Agent 1 supplies data and navigation at integration.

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

- [ ] Create a Vue component with a required array prop named `places`. Render the supplied records in order. Make each card show the destination name, activity, whole-trip time, and total price per person.
- [ ] Display the demo label and give each card a “View guide” link to `#/places/<id>`. Give each link an accessible name that includes the destination. Keep the layout readable at 360 pixels wide.

## Independent check

- [ ] Use a temporary local Vite entry named `preview-list.html` at the project root. Mount `PlaceList` directly with Vue’s `createApp(PlaceList, { places })`. For the local preview, copy the Lotus object above and derive the other two examples by replacing the first five fields from the table. This entry bypasses the application shell.
- [ ] Run `npm run dev` and open `/preview-list.html`. At 360 pixels wide, verify all three cards fit without horizontal scrolling. Confirm that Lotus Pond Walk is the only choice within three hours and US$10. Tab to its link, activate it, and check that the URL hash is `#/places/lotus-pond`.
- [ ] Remove your temporary entry and hand off the component with your check result. Agent 1 checks the destination page after integration.
