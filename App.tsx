/**
 * Product List App — React Native CLI (TypeScript)
 *
 * Features:
 *  - Portrait: 1 column | Landscape: 2 columns  (useWindowDimensions)
 *  - Sort by Price: none → asc → desc → none
 *  - Search: title + tags, triggers at ≥ 3 chars, debounced
 *  - Multi-select with checkboxes + Delete Selected
 *  - Search always filters the post-deletion list
 */

import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  memo,
} from 'react';
import {
  FlatList,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';

// ─── Types ─────────────────────────────────────────────────────────────────────

interface Product {
  id: string;
  title: string;
  price: number;
  tags: string[];
}

type SortState = 'none' | 'asc' | 'desc';

// ─── Data ──────────────────────────────────────────────────────────────────────

const INITIAL_PRODUCTS: Product[] = [
  { id: '1',  title: 'Wireless Headphones', price: 79.99,  tags: ['electronics', 'audio', 'bluetooth'] },
  { id: '2',  title: 'Running Shoes',        price: 120.00, tags: ['footwear', 'sports', 'fitness'] },
  { id: '3',  title: 'Coffee Maker',         price: 49.99,  tags: ['kitchen', 'appliances', 'coffee'] },
  { id: '4',  title: 'Yoga Mat',             price: 35.00,  tags: ['fitness', 'yoga', 'sports'] },
  { id: '5',  title: 'Backpack',             price: 65.00,  tags: ['travel', 'outdoors', 'bag'] },
  { id: '6',  title: 'Smartwatch',           price: 199.99, tags: ['electronics', 'wearable', 'fitness'] },
  { id: '7',  title: 'Desk Lamp',            price: 29.99,  tags: ['home', 'lighting', 'office'] },
  { id: '8',  title: 'Protein Powder',       price: 44.99,  tags: ['nutrition', 'fitness', 'supplements'] },
  { id: '9',  title: 'Sunglasses',           price: 89.00,  tags: ['fashion', 'accessories', 'outdoor'] },
  { id: '10', title: 'Portable Charger',     price: 39.99,  tags: ['electronics', 'travel', 'accessories'] },
  { id: '11', title: 'Notebook Set',         price: 18.50,  tags: ['stationery', 'office', 'writing'] },
  { id: '12', title: 'Water Bottle',         price: 22.00,  tags: ['fitness', 'hydration', 'outdoor'] },
  { id: '13', title: 'Bluetooth Speaker',    price: 55.00,  tags: ['electronics', 'audio', 'portable'] },
  { id: '14', title: 'Mechanical Keyboard',  price: 149.99, tags: ['electronics', 'office', 'gaming'] },
  { id: '15', title: 'Cooking Pan Set',      price: 95.00,  tags: ['kitchen', 'cookware', 'cooking'] },
];

const SORT_CYCLE: SortState[] = ['none', 'asc', 'desc'];
const SORT_LABEL: Record<SortState, string> = {
  none: 'Sort by Price',
  asc:  '↑ Price: Low–High',
  desc: '↓ Price: High–Low',
};

// ─── Tag colour palette ────────────────────────────────────────────────────────

const TAG_PALETTE = ['#E8F4FD', '#FFF3E0', '#E8F5E9', '#F3E5F5', '#FCE4EC', '#E0F7FA', '#FFFDE7'];
const tagColourCache: Record<string, string> = {};
const tagColour = (tag: string): string => {
  if (!tagColourCache[tag]) {
    tagColourCache[tag] = TAG_PALETTE[Object.keys(tagColourCache).length % TAG_PALETTE.length];
  }
  return tagColourCache[tag];
};

// ─── ProductCard ───────────────────────────────────────────────────────────────

interface CardProps {
  item: Product;
  selected: boolean;
  numColumns: number;
  onToggle: (id: string) => void;
}

const ProductCard = memo(({ item, selected, numColumns, onToggle }: CardProps) => (
  <TouchableOpacity
    style={[
      styles.card,
      numColumns === 2 && styles.cardLandscape,
      selected && styles.cardSelected,
    ]}
    onPress={() => onToggle(item.id)}
    activeOpacity={0.82}
  >
    {/* Checkbox */}
    <View style={[styles.checkbox, selected && styles.checkboxOn]}>
      {selected && <Text style={styles.tick}>✓</Text>}
    </View>

    {/* Body */}
    <View style={styles.cardBody}>
      <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
      <Text style={styles.cardPrice}>${item.price.toFixed(2)}</Text>
      <View style={styles.tagsRow}>
        {item.tags.map(tag => (
          <View key={tag} style={[styles.tag, { backgroundColor: tagColour(tag) }]}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>
    </View>
  </TouchableOpacity>
));

// ─── App ───────────────────────────────────────────────────────────────────────

export default function App(): React.JSX.Element {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const numColumns   = isLandscape ? 2 : 1;

  /** Master list — deletions modify this */
  const [items,       setItems]       = useState<Product[]>(INITIAL_PRODUCTS);
  const [query,       setQuery]       = useState('');
  const [liveSearch,  setLiveSearch]  = useState('');
  const [sortIdx,     setSortIdx]     = useState(0);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // ── Debounce: only apply search at ≥ 3 chars ──────────────────────────────
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length === 0)  { setLiveSearch(''); return; }
    if (trimmed.length < 3)    { return; }           // wait silently
    const t = setTimeout(() => setLiveSearch(trimmed.toLowerCase()), 200);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => { if (query.trim().length === 0) setLiveSearch(''); }, [query]);

  // ── Derived list: filter → sort ────────────────────────────────────────────
  const displayed = useMemo<Product[]>(() => {
    let list = liveSearch
      ? items.filter(p =>
          p.title.toLowerCase().includes(liveSearch) ||
          p.tags.some(t => t.toLowerCase().includes(liveSearch))
        )
      : items;

    const sort = SORT_CYCLE[sortIdx];
    if (sort === 'asc')  list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [items, liveSearch, sortIdx]);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const cycleSort    = useCallback(() => setSortIdx(i => (i + 1) % SORT_CYCLE.length), []);

  const toggleSelect = useCallback((id: string) =>
    setSelectedIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    }), []);

  const deleteSelected = useCallback(() => {
    setItems(prev => prev.filter(p => !selectedIds.has(p.id)));
    setSelectedIds(new Set());
  }, [selectedIds]);

  const toggleSelectAll = useCallback(() => {
    const allSelected = displayed.length > 0 && displayed.every(p => selectedIds.has(p.id));
    setSelectedIds(allSelected ? new Set() : new Set(displayed.map(p => p.id)));
  }, [displayed, selectedIds]);

  // ── Render helpers ─────────────────────────────────────────────────────────
  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
      <ProductCard
        item={item}
        selected={selectedIds.has(item.id)}
        numColumns={numColumns}
        onToggle={toggleSelect}
      />
    ),
    [selectedIds, numColumns, toggleSelect],
  );

  const keyExtractor = useCallback((item: Product) => item.id, []);

  const sortState       = SORT_CYCLE[sortIdx];
  const allSelected     = displayed.length > 0 && displayed.every(p => selectedIds.has(p.id));
  const waitChars       = 3 - query.trim().length;
  const showWaitHint    = query.trim().length > 0 && query.trim().length < 3;
  const showResultChip  = liveSearch.length > 0;

  const EmptyComponent = useMemo(() => (
    <View style={styles.empty}>
      <Text style={styles.emptyIcon}>🔍</Text>
      <Text style={styles.emptyText}>
        {showWaitHint
          ? `Type ${waitChars} more character${waitChars !== 1 ? 's' : ''} to search`
          : 'No products found'}
      </Text>
    </View>
  ), [showWaitHint, waitChars]);

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />

      {/* ── Header ── */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🛍️ Products</Text>
        <Text style={styles.headerMeta}>
          {items.length} item{items.length !== 1 ? 's' : ''} · {isLandscape ? 'Landscape' : 'Portrait'}
        </Text>
      </View>

      {/* ── Search ── */}
      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>🔎</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by title or tag  (min 3 chars)…"
          placeholderTextColor="#AAB4BD"
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          autoCapitalize="none"
          clearButtonMode="while-editing"
        />
        {query.length > 0 && Platform.OS === 'android' && (
          <TouchableOpacity onPress={() => setQuery('')} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* ── Toolbar ── */}
      <View style={styles.toolbar}>
        {/* Sort */}
        <TouchableOpacity
          style={[styles.btn, styles.btnSort, sortState !== 'none' && styles.btnSortActive]}
          onPress={cycleSort}
        >
          <Text style={[styles.btnText, sortState !== 'none' && styles.btnSortActiveText]}>
            {SORT_LABEL[sortState]}
          </Text>
        </TouchableOpacity>

        <View style={styles.toolbarRight}>
          {/* Select All */}
          <TouchableOpacity
            style={[styles.btn, styles.btnSel, allSelected && styles.btnSelActive]}
            onPress={toggleSelectAll}
            disabled={displayed.length === 0}
          >
            <Text style={[styles.btnText, allSelected && styles.btnSelActiveText]}>
              {allSelected ? 'Deselect All' : 'Select All'}
            </Text>
          </TouchableOpacity>

          {/* Delete */}
          <TouchableOpacity
            style={[styles.btn, styles.btnDel, selectedIds.size === 0 && styles.btnDelDisabled]}
            onPress={deleteSelected}
            disabled={selectedIds.size === 0}
          >
            <Text style={styles.btnDelText}>
              🗑️{selectedIds.size > 0 ? ` (${selectedIds.size})` : ''}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Status chip ── */}
      {showResultChip && (
        <View style={styles.chip}>
          <Text style={styles.chipText}>
            {displayed.length} result{displayed.length !== 1 ? 's' : ''} for "{liveSearch}"
          </Text>
        </View>
      )}
      {showWaitHint && (
        <View style={[styles.chip, styles.chipWarn]}>
          <Text style={styles.chipText}>
            Type {waitChars} more character{waitChars !== 1 ? 's' : ''} to search…
          </Text>
        </View>
      )}

      {/* ── List ── */}
      <FlatList<Product>
        key={`cols-${numColumns}`}        // re-mount on orientation change
        data={displayed}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={numColumns}
        contentContainerStyle={[
          styles.list,
          displayed.length === 0 && styles.listEmpty,
        ]}
        columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined}
        ListEmptyComponent={EmptyComponent}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews
        maxToRenderPerBatch={12}
        windowSize={10}
      />
    </SafeAreaView>
  );
}

// ─── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8F9FA' },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EAECEF',
  },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#1A1D23', letterSpacing: -0.3 },
  headerMeta:  { fontSize: 13, color: '#6B7684', fontWeight: '500' },

  // Search
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 14,
    marginVertical: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#DDE2E8',
    paddingHorizontal: 12,
    height: 46,
    ...Platform.select({
      ios:     { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4 },
      android: { elevation: 2 },
    }),
  },
  searchIcon:    { fontSize: 16, marginRight: 8 },
  searchInput:   { flex: 1, fontSize: 15, color: '#1A1D23', paddingVertical: 0 },
  clearBtn:      { padding: 4 },
  clearBtnText:  { fontSize: 14, color: '#AAB4BD', fontWeight: '600' },

  // Toolbar
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingBottom: 8,
    gap: 8,
  },
  toolbarRight:  { flexDirection: 'row', gap: 8, flex: 1, justifyContent: 'flex-end' },

  // Buttons – base
  btn: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: { fontSize: 13, fontWeight: '600', color: '#444B55' },

  // Sort
  btnSort:           { borderColor: '#6366F1', backgroundColor: '#F5F5FF' },
  btnSortActive:     { backgroundColor: '#6366F1', borderColor: '#6366F1' },
  btnSortActiveText: { color: '#FFFFFF' },

  // Select All
  btnSel:           { borderColor: '#DDE2E8', backgroundColor: '#FFFFFF' },
  btnSelActive:     { borderColor: '#10B981', backgroundColor: '#ECFDF5' },
  btnSelActiveText: { color: '#059669' },

  // Delete
  btnDel:         { borderColor: '#F87171', backgroundColor: '#FFF5F5' },
  btnDelDisabled: { borderColor: '#E2E8F0', backgroundColor: '#F8F9FA', opacity: 0.45 },
  btnDelText:     { fontSize: 13, fontWeight: '700', color: '#EF4444' },

  // Chips
  chip:     { marginHorizontal: 14, marginBottom: 8, backgroundColor: '#EEF2FF', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 5 },
  chipWarn: { backgroundColor: '#FFF7ED' },
  chipText: { fontSize: 12, color: '#4B5563', fontWeight: '500' },

  // List
  list:          { paddingHorizontal: 14, paddingBottom: 30, gap: 10 },
  listEmpty:     { flexGrow: 1 },
  columnWrapper: { gap: 10 },

  // Card
  card: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1.5,
    borderColor: '#EAECEF',
    alignItems: 'flex-start',
    ...Platform.select({
      ios:     { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 6 },
      android: { elevation: 3 },
    }),
  },
  cardLandscape: { minHeight: 120 },
  cardSelected:  { borderColor: '#6366F1', backgroundColor: '#F5F5FF' },

  // Checkbox
  checkbox: {
    width: 22, height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    marginRight: 12,
    marginTop: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: { backgroundColor: '#6366F1', borderColor: '#6366F1' },
  tick:       { color: '#FFFFFF', fontSize: 13, fontWeight: '700', lineHeight: 16 },

  // Card body
  cardBody:  { flex: 1 },
  cardTitle: { fontSize: 15, fontWeight: '600', color: '#1A1D23', marginBottom: 4, lineHeight: 20 },
  cardPrice: { fontSize: 16, fontWeight: '700', color: '#6366F1', marginBottom: 8 },

  // Tags
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  tag:     { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  tagText: { fontSize: 11, fontWeight: '600', color: '#4B5563', textTransform: 'capitalize' },

  // Empty
  empty:     { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 80, gap: 12 },
  emptyIcon: { fontSize: 48 },
  emptyText: { fontSize: 15, color: '#9CA3AF', textAlign: 'center', fontWeight: '500', paddingHorizontal: 30 },
});
