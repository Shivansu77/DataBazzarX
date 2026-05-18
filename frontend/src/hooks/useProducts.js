import { useCallback, useEffect, useState } from 'react';
import { getProducts } from '../api/products';

/**
 * useProducts — fetches a paginated list of products with filters.
 * @param {Object} initialFilters
 */
export function useProducts(initialFilters = {}) {
  const [products, setProducts] = useState([]);
  const [meta, setMeta]         = useState(null);   // pagination meta
  const [filters, setFilters]   = useState(initialFilters);
  const [isLoading, setLoading] = useState(false);
  const [error, setError]       = useState(null);

  const fetchProducts = useCallback(async (params) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getProducts(params);
      setProducts(data.data);       // paginated data array
      setMeta(data.meta);           // links, current_page, last_page, etc.
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load products.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Re-fetch whenever filters change
  useEffect(() => {
    fetchProducts(filters);
  }, [filters, fetchProducts]);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: 1 }));
  }, []);

  const replaceFilters = useCallback((nextFilters) => {
    setFilters(nextFilters);
  }, []);

  const goToPage = useCallback((page) => {
    setFilters((prev) => ({ ...prev, page }));
  }, []);

  return { products, meta, filters, isLoading, error, updateFilters, replaceFilters, goToPage };
}
