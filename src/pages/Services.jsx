import { useState } from "react";
import services from "../data/services.json";
import ServiceCard from "../components/ServiceCard";
import BookingModal from "../components/BookingModal";
import { CATEGORIES } from "../utils/constants";
import "./Services.css";

function Services() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBook = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  // Filter services by category and search query
  const filteredServices = services.filter((service) => {
    const matchesCategory =
      selectedCategory === "All" || service.category === selectedCategory;
    const matchesSearch = service.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="services-page">
      <div className="services-header">
        <span className="services-tag">💅 Explore Catalog</span>
        <h1>Our Premium Services</h1>
        <p>
          We offer a comprehensive range of beauty, hair, skin, and spa treatments. 
          Use filters or search to find your perfect experience.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="services-filters-bar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search services by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search" onClick={() => setSearchQuery("")}>
              ✕
            </button>
          )}
        </div>

        <div className="category-filters">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      {filteredServices.length > 0 ? (
        <div className="services-grid">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onBook={handleBook}
            />
          ))}
        </div>
      ) : (
        <div className="services-empty-state">
          <div className="empty-icon">📂</div>
          <h3>No Services Found</h3>
          <p>We couldn't find any services matching "{searchQuery}" in category "{selectedCategory}".</p>
          <button
            className="reset-filters-btn"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Booking Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        service={selectedService}
      />
    </div>
  );
}

export default Services;