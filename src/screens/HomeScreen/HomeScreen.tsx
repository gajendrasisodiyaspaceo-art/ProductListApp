import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { View, SafeAreaView, StatusBar } from 'react-native';
import { useWindowDimensions } from 'react-native';

import Header      from '../../components/Header/Header';
import SearchBar   from '../../components/SearchBar/SearchBar';
import ActionsBar  from '../../components/ActionsBar/ActionsBar';
import ProductList from '../../components/ProductList/ProductList';
import CustomText  from '../../common/CustomText/CustomText';
import Toast       from '../../common/Toast/Toast';

import { Product, SortState } from '../../types';
import { INITIAL_PRODUCTS } from '../../data/products';
import { filterProducts, MIN_SEARCH_LENGTH } from '../../utils/searchUtils';
import { sortProducts, nextSortState } from '../../utils/sortUtils';
import { colors } from '../../styles/theme';
import styles from './HomeScreen.styles';

const HomeScreen = () => {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const numColumns  = isLandscape ? 2 : 1;

  // ── State ──────────────────────────────────────────────────────────────────
  const [items,       setItems]       = useState<Product[]>(INITIAL_PRODUCTS);
  const [query,       setQuery]       = useState<string>('');
  const [activeQuery, setActiveQuery] = useState<string>('');
  const [sortState,   setSortState]   = useState<SortState>('none');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // ── Toast state ────────────────────────────────────────────────────────────
  const [toastVisible,  setToastVisible]  = useState(false);
  const [toastMessage,  setToastMessage]  = useState('');
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToastMessage(message);
    setToastVisible(true);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2500);
  }, []);

  // ── Debounced search — activates only at ≥ 3 chars ────────────────────────
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length === 0) { setActiveQuery(''); return; }
    if (trimmed.length < MIN_SEARCH_LENGTH) return;
    const timer = setTimeout(() => setActiveQuery(trimmed.toLowerCase()), 200);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (query.trim().length === 0) setActiveQuery('');
  }, [query]);

  // ── Cleanup toast timer on unmount ─────────────────────────────────────────
  useEffect(() => {
    return () => { if (toastTimer.current) clearTimeout(toastTimer.current); };
  }, []);

  // ── Derived: filtered + sorted ─────────────────────────────────────────────
  const displayedItems = useMemo<Product[]>(() => {
    const filtered = filterProducts(items, activeQuery);
    return sortProducts(filtered, sortState);
  }, [items, activeQuery, sortState]);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleSort = useCallback(() => {
    setSortState(prev => nextSortState(prev));
  }, []);

  const handleToggleSelect = useCallback((id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    const allSelected = displayedItems.every(p => selectedIds.has(p.id));
    setSelectedIds(allSelected ? new Set() : new Set(displayedItems.map(p => p.id)));
  }, [displayedItems, selectedIds]);

  const handleDeleteSelected = useCallback(() => {
    const count = selectedIds.size;
    setItems(prev => prev.filter(p => !selectedIds.has(p.id)));
    setSelectedIds(new Set());
    showToast(`${count} item${count !== 1 ? 's' : ''} deleted`);
  }, [selectedIds, showToast]);

  // ── Derived flags ──────────────────────────────────────────────────────────
  const allSelected    = displayedItems.length > 0 && displayedItems.every(p => selectedIds.has(p.id));
  const showWaitHint   = query.trim().length > 0 && query.trim().length < MIN_SEARCH_LENGTH;
  const showResultChip = activeQuery.length > 0;
  const charsLeft      = MIN_SEARCH_LENGTH - query.trim().length;

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      <Header itemCount={items.length} isLandscape={isLandscape} />
      <SearchBar value={query} onChangeText={setQuery} />
      <ActionsBar
        sortState={sortState}
        onSort={handleSort}
        selectedCount={selectedIds.size}
        allSelected={allSelected}
        hasItems={displayedItems.length > 0}
        onSelectAll={handleSelectAll}
        onDeleteSelected={handleDeleteSelected}
      />

      {/* Status chips */}
      {showResultChip && (
        <View style={styles.chip}>
          <CustomText variant="small" style={styles.chipText}>
            {displayedItems.length} result{displayedItems.length !== 1 ? 's' : ''} for "{activeQuery}"
          </CustomText>
        </View>
      )}
      {showWaitHint && (
        <View style={[styles.chip, styles.chipWarn]}>
          <CustomText variant="small" style={styles.chipText}>
            Type {charsLeft} more character{charsLeft !== 1 ? 's' : ''} to search…
          </CustomText>
        </View>
      )}

      <ProductList
        products={displayedItems}
        selectedIds={selectedIds}
        numColumns={numColumns}
        onToggleSelect={handleToggleSelect}
        searchQuery={query}
      />

      {/* Toast notification */}
      <Toast visible={toastVisible} message={toastMessage} type="success" />
    </SafeAreaView>
  );
};

export default HomeScreen;
