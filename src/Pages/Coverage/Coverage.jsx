import { useMemo, useState } from "react";
import Banner from "../../Shared/Banner";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// Leaflet icon fix
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { FaSearch } from "react-icons/fa";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});
// Bangladesh bounding box
const BANGLADESH_BOUNDS = [
  [20.34, 88.01], // Southwest
  [26.64, 92.67], // Northeast
];

// Helper component to recenter map
const RecenterMap = ({ bounds }) => {
  const map = useMap();

  if (bounds) {
    map.fitBounds(bounds, {
      padding: [50, 50],
    });
  }

  return null;
};

const Coverage = () => {
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const coverageLocations = [
    { name: "Dhaka", position: [23.8103, 90.4125] },
    { name: "Chattogram", position: [22.3569, 91.7832] },
    { name: "Sylhet", position: [24.8949, 91.8687] },
    { name: "Rajshahi", position: [24.3745, 88.6042] },
    { name: "Khulna", position: [22.8456, 89.5403] },
    { name: "Barishal", position: [22.701, 90.3535] },
    { name: "Rangpur", position: [25.7439, 89.2752] },
    { name: "Mymensingh", position: [24.75, 90.4167] },
  ];
  const filteredLocations = useMemo(() => {
    return coverageLocations.filter((location) =>
      location.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const bannerSlides = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=870&auto=format&fit=crop",
      title: "Our Delivery Coverage",
      subtitle:
        "Reliable parcel delivery across cities, districts, and nationwide routes with real-time tracking.",
      ctaText: "Check Coverage Area",
      overlay: "center",
    },
  ];

  // Filter locations based on search

  return (
    <div>
      {/* Banner */}
      <Banner bannerSlides={bannerSlides} />

      <section className="py-16 bg-base-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold mb-3">Coverage Map</h2>
            <p className="text-base-content/70 max-w-2xl mx-auto">
              Search your city to check delivery availability.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-md mx-auto mb-8 z-50">
            <div className="flex items-center">
              <input
                type="text"
                placeholder="Search city (e.g. Dhaka)"
                className="input input-bordered w-full"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
              />
              <button className="btn btn-square btn-primary">
                <FaSearch />
              </button>
            </div>

            {/* Suggestions Dropdown */}
            {showSuggestions && filteredLocations.length > 0 && (

              <ul className="absolute z-0 mt-1 w-full bg-base-100 border border-base-300 rounded-md shadow-lg">
                {filteredLocations.map((location) => (
                  <li
                    key={location.name}
                    className="px-4 py-2 cursor-pointer hover:bg-base-200"
                    onClick={() => {
                      setSearch(location.name);
                      setShowSuggestions(false);
                    }}
                  >
                    {location.name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Map */}
          <div className="h-[500px] w-full rounded-xl overflow-hidden shadow-md mb-8">
            <MapContainer
              bounds={BANGLADESH_BOUNDS}
              scrollWheelZoom={false}
              className="h-full w-full"
              maxBounds={BANGLADESH_BOUNDS}
              maxBoundsViscosity={1.0}
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {filteredLocations.length > 0 ? (
                <RecenterMap
                  bounds={filteredLocations.map((l) => l.position)}
                />
              ) : (
                <RecenterMap bounds={BANGLADESH_BOUNDS} />
              )}{" "}
              {filteredLocations.map((location) => (
                <Marker key={location.name} position={location.position}>
                  <Popup>
                    <strong>{location.name}</strong>
                    <br />
                    Delivery Available
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* No Result */}
          {filteredLocations.length === 0 && (
            <p className="text-center text-error mb-6">
              No coverage found for this area.
            </p>
          )}

          {/* CTA */}
          <div className="text-center">
            <button className="btn btn-primary px-10">
              Check Delivery Availability
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Coverage;
