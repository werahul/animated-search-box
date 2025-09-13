"use client";
import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaSearch, FaCog, FaKeyboard } from "react-icons/fa";
import Switch from "../components/Switch";
import SearchResult from "../components/SearchResult";
import { DATA } from "../data/data";

const FILTERS = [
  { key: "file", label: "Files" },
  { key: "person", label: "People" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({ file: true, person: true });
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);


  useEffect(() => {
    if (query) {
      setLoading(true);
      setShowResults(true);
      const t = setTimeout(() => setLoading(false), 500);
      return () => clearTimeout(t);
    } else {
      setShowResults(false);
      setLoading(false);
    }
  }, [query]);

  const filtered = useMemo(
    () =>
      DATA.filter(
        (item) =>
          filters[item.type] &&
          item.name.toLowerCase().includes(query.toLowerCase())
      ),
    [filters, query]
  );

  // Handlers
  const handleInputChange = useCallback((e) => setQuery(e.target.value), []);
  const handleInputFocus = useCallback(() => setShowResults(true), []);
  const handleClear = useCallback(() => setQuery(""), []);
  const handleToggleFilters = useCallback(() => setShowFilters((f) => !f), []);
  const handleSetAllFilters = useCallback(
    () => setFilters({ file: true, person: true }),
    []
  );
  const handleToggleFilter = useCallback(
    (key) =>
      setFilters((prev) => ({
        ...prev,
        [key]: !prev[key],
      })),
    []
  );

  return (
    <div className="w-full max-w-md mx-auto mt-10 bg-white rounded-xl shadow-lg p-4">

      {/* Search Input */}
      <div className="flex items-center border-b border-gray-200 pb-2 relative">
        <FaSearch className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-[14px] -mt-1" />
        <input
          ref={inputRef}
          className="flex-1 outline-none text-[14px] px-8 py-1"
          placeholder="Search"
          value={query}
          onFocus={handleInputFocus}
          onChange={handleInputChange}
        />
        <span className="ml-2 text-xs text-gray-400 flex items-center gap-1 whitespace-nowrap">
          <FaKeyboard /> Ctrl + K
        </span>
        {query && (
          <button
            className="ml-2 text-gray-400 hover:text-gray-600 cursor-pointer"
            onClick={handleClear}
            aria-label="Clear search"
            type="button"
          >
            Clear
          </button>
        )}
        <button
          className="ml-2 text-gray-400 hover:text-gray-600 cursor-pointer"
          onClick={handleToggleFilters}
          aria-label="Show filters"
          type="button"
        >
          <FaCog />
        </button>
      </div>

      {/* Filter Tabs */}
      {showFilters && (
        <div className="flex items-center mt-3 gap-4">
          <div className="flex gap-2">
            <button
              className={`px-2 py-1 ${Object.values(filters).every(Boolean) ? "bg-gray-100 font-semibold rounded-xl" : ""}`}
              onClick={handleSetAllFilters}
              type="button"
            >
              All
            </button>
            {FILTERS.map((f) => (
              <button
                key={f.key}
                className={`px-2 py-1 ${filters[f.key] && !Object.values(filters).every(Boolean) ? "bg-gray-100 font-semibold rounded-xl" : ""}`}
                onClick={() => handleToggleFilter(f.key)}
                type="button"
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="ml-auto flex gap-2">
            {FILTERS.map((f) => (
              <Switch
                key={f.key}
                label={f.label}
                checked={filters[f.key]}
                onChange={() => handleToggleFilter(f.key)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Data Result */}
      <div className="mt-4 min-h-[120px]">
        <AnimatePresence>
          {showResults ? (
            loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-center py-8"
              >
                <span className="loader border-4 border-blue-200 border-t-blue-500 rounded-full w-8 h-8 animate-spin" />
              </motion.div>
            ) : filtered.length > 0 ? (
              filtered.map((item) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <SearchResult item={item} query={query} />
                </motion.div>
              ))
            ) : (
              <motion.div
                key="noresults"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center text-gray-400 py-6"
              >
                No results found.
              </motion.div>
            )
          ) : null}
        </AnimatePresence>
      </div>
      <style>{`
        .loader {
          border-style: solid;
          border-right-color: transparent;
        }
      `}</style>
    </div>
  );
}