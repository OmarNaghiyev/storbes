const mapsUrl = "https://maps.google.com/?q=1016+State+St+Erie+PA+16501";

export default function MapEmbed() {
  return (
    <figure className="map-figure">
      <div className="map">
        {/* Out of the tab order: focus inside Google's frame cannot show a ring
            on this page. Keyboard users get the link below instead. */}
        <iframe
          title="Storbes Market location: 1016 State St, Erie, PA 16501"
          src="https://maps.google.com/maps?q=1016+State+St,+Erie,+PA+16501&output=embed"
          allowFullScreen
          loading="lazy"
          tabIndex={-1}
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <figcaption>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          Open the map in Google Maps
        </a>
      </figcaption>
    </figure>
  );
}
