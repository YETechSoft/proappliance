### Pro Appliance Express

The Book Online page reads service and appliance types from the admin backend.
Set `ADMIN_API_URL=http://localhost:8082/api` for local development. Production
defaults to `https://api.proapplianceexpress.com/api`.

For Book Online order creation, set the same server-side secret in the web host
and admin backend as `PUBLIC_BOOKING_API_KEY`. This secret is never sent to the browser.

### Google reviews on the homepage

For local development without Google Places or Elfsight requests, set
`GOOGLE_REVIEWS_DISABLED=true` in `.env.development.local` and restart Next.js.
The homepage shows a Google Maps link. Set the value to `false` for a live
preview using the credentials below.

Enable billing and Places API (New) in Google Cloud. Restrict the API key to
Places API (New). Set these variables on the web host and redeploy. For local
development, set them in `.env.local`.

```dotenv
GOOGLE_PLACES_API_KEY=
GOOGLE_PLACES_ID=
```

Use the [Place ID finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder)
to find the Pro Appliance Express listing in Malden, MA. The API key stays on
the server. Place Details requests with reviews use the Enterprise + Atmosphere
tier. Review the [Places API policies](https://developers.google.com/maps/documentation/places/web-service/policies)
for the public terms and privacy disclosures before enabling live reviews.

The homepage links to the listing on Google Maps when the credentials are missing
or the request fails. With a working API response, it shows the current rating,
review count, and up to five reviews in Google's relevance order.

#### Elfsight widget

In the [Elfsight Google Reviews editor](https://elfsight.com/google-reviews-widget/),
select the Pro Appliance Express listing, publish the widget, and open
**Install → Embed Code**. Copy the UUID after `elfsight-app-` into
`ELFSIGHT_GOOGLE_REVIEWS_WIDGET_ID` on the web host and redeploy. For a local
preview, set the same variable in `.env.local` and restart the dev server.

Use a Carousel widget. The homepage loads it as the reviews section approaches
the viewport. If the script fails or the widget shows no review cards within
five seconds, the homepage requests the Places API carousel instead. The Google
Maps link is available while the widget loads. Leaving the ID unset uses the
Places API carousel directly.
