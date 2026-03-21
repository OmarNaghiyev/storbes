export default function MapEmbed() {
  return (
    <div className="w-full h-64 md:h-80 rounded-lg overflow-hidden shadow-md border border-gray-100">
      <iframe
        title="Storbes Market location — 1016 State St, Erie, PA 16501"
        src="https://maps.google.com/maps?q=1016+State+St,+Erie,+PA+16501&output=embed"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
