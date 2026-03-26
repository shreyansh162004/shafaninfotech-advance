import React, { useState, useMemo } from "react";
import { products, categories, getFilterOptions } from "../data/products";
import ProductCard from "../components/ProductCard";
import { Search, Filter, X } from "lucide-react";

const FilterSection = ({ title, options, filterType, filters, onFilterChange }) => (
  <div className="mb-4">
    <h3 className="text-sm font-medium text-gray-700 mb-2 uppercase tracking-wide">{title}</h3>
    <div className="space-y-1">
      {options.map(option => (
        <label key={option} className="flex items-center text-sm">
          <input
            type="checkbox"
            checked={filters[filterType].includes(option)}
            onChange={(e) => onFilterChange(filterType, option, e.target.checked)}
            className="rounded border-gray-300 text-gray-600 focus:ring-gray-400"
          />
          <span className="ml-2 text-gray-600">{option}</span>
        </label>
      ))}
    </div>
  </div>
);

const ProductsPage = () => {
  const filterOptions = useMemo(() => getFilterOptions(), []);
  
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(() => ({
    ram: [],
    storage: [],
    processor: [],
    graphics: [],
    priceRange: [getFilterOptions().priceRange.min, getFilterOptions().priceRange.max]
  }));
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        Object.values(product.specs).some(spec =>
          spec.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    // Specs filters
    if (filters.ram.length > 0) {
      filtered = filtered.filter(product => filters.ram.includes(product.specs.ram));
    }
    if (filters.storage.length > 0) {
      filtered = filtered.filter(product => filters.storage.includes(product.specs.storage));
    }
    if (filters.processor.length > 0) {
      filtered = filtered.filter(product => filters.processor.includes(product.specs.processor));
    }
    if (filters.graphics.length > 0) {
      filtered = filtered.filter(product => filters.graphics.includes(product.specs.graphics));
    }

    // Price filter
    filtered = filtered.filter(product =>
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );

    return filtered;
  }, [selectedCategory, searchQuery, filters]);

  const handleFilterChange = (filterType, value, checked) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: checked
        ? [...prev[filterType], value]
        : prev[filterType].filter(item => item !== value)
    }));
  };

  const clearFilters = () => {
    setFilters({
      ram: [],
      storage: [],
      processor: [],
      graphics: [],
      priceRange: [filterOptions.priceRange.min, filterOptions.priceRange.max]
    });
    setSearchQuery("");
    setSelectedCategory("All");
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-2xl font-light text-gray-800 tracking-wide">Products</h1>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-sm"
          >
            <Filter size={16} />
            Filters
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-300 text-sm bg-gray-50"
            />
          </div>
        </div>

        <div className="flex gap-12">
          {/* Filters Sidebar */}
          <div className={`w-64 ${showFilters ? 'block' : 'hidden'} md:block`}>
            <div className="sticky top-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-light text-gray-800">Filters</h2>
                <button
                  onClick={clearFilters}
                  className="text-xs text-gray-500 hover:text-gray-700 uppercase tracking-wide"
                >
                  Clear
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">Category</h3>
                <div className="flex flex-wrap gap-1">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                        selectedCategory === category
                          ? "bg-gray-800 text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">
                  Price
                </h3>
                <div className="text-xs text-gray-500 mb-2">
                  ₹{filters.priceRange[0].toLocaleString()} - ₹{filters.priceRange[1].toLocaleString()}
                </div>
                <div className="space-y-2">
                  <input
                    type="range"
                    min={filterOptions.priceRange.min}
                    max={filterOptions.priceRange.max}
                    value={filters.priceRange[0]}
                    onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [parseInt(e.target.value), prev.priceRange[1]] }))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <input
                    type="range"
                    min={filterOptions.priceRange.min}
                    max={filterOptions.priceRange.max}
                    value={filters.priceRange[1]}
                    onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [prev.priceRange[0], parseInt(e.target.value)] }))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              <FilterSection title="RAM" options={filterOptions.ram} filterType="ram" filters={filters} onFilterChange={handleFilterChange} />
              <FilterSection title="Storage" options={filterOptions.storage} filterType="storage" filters={filters} onFilterChange={handleFilterChange} />
              <FilterSection title="Processor" options={filterOptions.processor} filterType="processor" filters={filters} onFilterChange={handleFilterChange} />
              <FilterSection title="Graphics" options={filterOptions.graphics} filterType="graphics" filters={filters} onFilterChange={handleFilterChange} />
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-6 text-xs text-gray-500 uppercase tracking-wide">
              {filteredProducts.length} products
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-gray-400 text-sm mb-4">No products found</p>
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 text-sm"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
