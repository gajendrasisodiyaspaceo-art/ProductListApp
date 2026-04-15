import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { View, StatusBar, Vibration, Pressable, FlatList, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { useWindowDimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import Icon from '@react-native-vector-icons/material-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

import Header from '../../components/Header/Header';
import SearchBar from '../../components/SearchBar/SearchBar';
import SortButton from '../../components/SortButton/SortButton';
import ProductList from '../../components/ProductList/ProductList';
import EditProductModal from '../../components/EditProductModal/EditProductModal';
import CustomText from '../../common/CustomText/CustomText';
import Toast from '../../common/Toast/Toast';

// import { CustomText, Toast } from '../../common';

import { Product, SortState } from '../../types';
import { INITIAL_PRODUCTS } from '../../data/products';
import { filterProducts, MIN_SEARCH_LENGTH } from '../../utils/searchUtils';
import { sortProducts, nextSortState } from '../../utils/sortUtils';
import { colors } from '../../styles/theme';
import styles from './HomeScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';

// const getAllTags = (products: Product[]): string[] => {
//   const allTags = products.flatMap(item => item.tags);
//   return ['All', ...new Set(allTags)];
// }; //.tag

const HomeScreen = () => {
  const { t } = useTranslation();
  // const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const numColumns = isLandscape ? 2 : 1;

  const [items, setItems] = useState<Product[]>(INITIAL_PRODUCTS);
  const [query, setQuery] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [sortState, setSortState] = useState<SortState>('none');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [multiSelectMode, setMultiSelectMode] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [priceRange, setPriceRange] = useState('All');
  const [selectedTag, setSelectedTag] = useState('All');
const [refreshing, setRefreshing] = useState(false);

  const PAGE_SIZE = 10;
  const [page, setPage] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const priceRanges = [
    { label: 'All', min: 0, max: Infinity },
    { label: '0 - 50', min: 0, max: 50 },
    { label: '50 - 100', min: 50, max: 100 },
    { label: '100 - 150', min: 100, max: 150 },
    { label: '150+', min: 150, max: Infinity },
  ];

  const showToast = useCallback((msg: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToastMessage(msg);
    setToastVisible(true);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2500);
  }, []);

  const filteredItems = useMemo<Product[]>(() => {
    let filtered = filterProducts(items, activeQuery);

    if (priceRange !== 'All') {
      const range = priceRanges.find(r => r.label === priceRange);
      if (range) {
        filtered = filtered.filter(p => p.price >= range.min && p.price <= range.max);
      }
    }

    if (selectedTag !== 'All') {
      filtered = filtered.filter(p => p.tags.includes(selectedTag));
    }

    return sortProducts(filtered, sortState);
  }, [items, activeQuery, sortState, priceRange, selectedTag]);




  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length === 0) { setActiveQuery(''); return; }
    if (trimmed.length < MIN_SEARCH_LENGTH) return;
    const timer = setTimeout(() => setActiveQuery(trimmed.toLowerCase()), 200);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => { if (query.trim().length === 0) setActiveQuery(''); }, [query]);
  useEffect(() => { return () => { if (toastTimer.current) clearTimeout(toastTimer.current); }; }, []);


  const displayedItems = useMemo<Product[]>(() => {
    let filtered = filterProducts(items, activeQuery);

    if (priceRange !== 'All') {
      const range = priceRanges.find(r => r.label === priceRange);
      if (range) {
        filtered = filtered.filter(p => p.price >= range.min && p.price <= range.max);
      }
    }

    // if (selectedTag !== 'All') {
    //   filtered = filtered.filter(p => p.tags.includes(selectedTag));
    // } //.tag

    return sortProducts(filtered, sortState);
  }, [items, activeQuery, sortState, priceRange, selectedTag]);

  const displayedItemsLoadMore = useMemo<Product[]>(() => {
    return filteredItems.slice(0, page * PAGE_SIZE);
  }, [filteredItems, page]);
  // const tags = useMemo(() => getAllTags(items), [items]); //.tag
  const hasMore = displayedItemsLoadMore.length < filteredItems.length;

  const handleSort = useCallback(() => setSortState(prev => nextSortState(prev)), []);

  const handleToggleSelect = useCallback((id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    const allSel = displayedItems.every(p => selectedIds.has(p.id));
    setSelectedIds(allSel ? new Set() : new Set(displayedItems.map(p => p.id)));
  }, [displayedItems, selectedIds]);

  const handleDeleteSelected = useCallback(() => {
    const count = selectedIds.size;
    setItems(prev => prev.filter(p => !selectedIds.has(p.id)));
    setSelectedIds(new Set());
    setMultiSelectMode(false);
    showToast(t('toast.deleted', { count }));
  }, [selectedIds, showToast, t]);

  const handleLongPress = useCallback((id: string) => {
    Vibration.vibrate(50);
    setMultiSelectMode(true);
    setSelectedIds(new Set([id]));
  }, []);

  // const handleItemPress = useCallback((id: string) => {
  //   if (multiSelectMode) {
  //     handleToggleSelect(id);
  //   } else {
  //     const product = items.find(p => p.id === id);
  //     if (product) navigation.navigate('Detail', { product });
  //   }
  // }, [multiSelectMode, handleToggleSelect, items, navigation]);

  const handleExitMultiSelect = useCallback(() => {
    setMultiSelectMode(false);
    setSelectedIds(new Set());
  }, []);

  const handleDeleteSingle = useCallback((id: string) => {
    setItems(prev => prev.filter(p => p.id !== id));
    showToast(t('toast.deleted', { count: 1 }));
  }, [showToast, t]);

  const handleEditPress = useCallback((product: Product) => {
    setEditingProduct(product);
  }, []);

  const handleSaveEdit = useCallback((id: string, title: string, price: number) => {
    setItems(prev => prev.map(p => p.id === id ? { ...p, title, price } : p));
    setEditingProduct(null);
    showToast(t('toast.updated', { title }));
  }, [showToast, t]);

  const handleCancelEdit = useCallback(() => {
    setEditingProduct(null);
  }, []);

  // useEffect(() => {
  //   if (priceRange !== 'All') {
  //     const range = priceRanges.find(r => r.label === priceRange);
  //     filtered = filtered.filter(item =>
  //       item.price >= range.min && item.price <= range.max
  //     );
  //   }
  // }, []);

  useEffect(() => {
    if (multiSelectMode && displayedItems.length === 0) {
      setMultiSelectMode(false);
      setSelectedIds(new Set());
    }
  }, [multiSelectMode, displayedItems.length]);

  const handleLoadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);

    // Fake 500ms delay to show loading spinner (remove in production)
    setTimeout(() => {
      setPage(prev => prev + 1);
      setIsLoadingMore(false);
    }, 500);
  }, [isLoadingMore, hasMore]);
  const ListFooter = useCallback(() => {
    if (!isLoadingMore) return null;
    return (
      <View style={{ paddingVertical: 20, alignItems: 'center' }}>
        <ActivityIndicator size="small" color={colors.primary} />
      </View>
    );
  }, [isLoadingMore]);

  // useEffect(() => {
  //   if (selectedTag !== 'All' && !tags.includes(selectedTag)) {
  //     setSelectedTag('All');
  //   }
  // }, [tags, selectedTag]); //.tag

  useEffect(() => {
    setPage(1);
  }, [activeQuery, priceRange, selectedTag, sortState]);

  const allSelected = displayedItems.length > 0 && displayedItems.every(p => selectedIds.has(p.id));
  const showWaitHint = query.trim().length > 0 && query.trim().length < MIN_SEARCH_LENGTH;
  const showResultChip = activeQuery.length > 0;
  const charsLeft = MIN_SEARCH_LENGTH - query.trim().length;
const dataEmpty = displayedItems.length === 0;
console.log('dataEmpty--',dataEmpty);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setItems(INITIAL_PRODUCTS);
      setRefreshing(false);
      showToast(t('Successfully refreshed'));
    }, 1500);
  }, [showToast, t]);
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.headerBg} />

      <Header itemCount={items.length} isLandscape={isLandscape} />

      <SearchBar value={query} onChangeText={setQuery} />

      {(showResultChip || showWaitHint) && (
        <View style={styles.chipsRow}>
          {showResultChip && (
            <View style={styles.chip}>
              <View style={styles.chipDot} />
              <CustomText variant="small" style={styles.chipText}>
                {t('search.results', { count: displayedItems.length, query: activeQuery })}
              </CustomText>
            </View>
          )}
          {showWaitHint && (
            <View style={[styles.chip, styles.chipWarn]}>
              <View style={[styles.chipDot, styles.chipDotWarn]} />
              <CustomText variant="small" style={styles.chipText}>
                {t('search.waitHint', { count: charsLeft })}
              </CustomText>
            </View>
          )}
        </View>
      )}

      <View style={styles.sectionRow}>
        <CustomText style={styles.sectionLabel}>
          {displayedItems.length} {t('header.product')}
        </CustomText>
        <CustomText style={styles.sectionLabel}>

          {displayedItems.length} of {filteredItems.length} {t('header.product')}
        </CustomText>
        <SortButton sortState={sortState} onPress={handleSort} dataEmpty={dataEmpty} />
      </View>


      {/* <FlatList
        data={tags}
        keyExtractor={(item) => item}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tagFilterRow}
        renderItem={({ item }) => {
          const isActive = selectedTag === item;
          return (
            <TouchableOpacity
              onPress={() => setSelectedTag(item)}
              style={[styles.tagChip, isActive && styles.tagChipActive]}
            >
              <Text style={[styles.tagChipText, isActive && styles.tagChipTextActive]}>
                {item === 'All' ? t('tags.all') : item}
              </Text>
            </TouchableOpacity>
          );
        }}
      /> */}


      <ProductList
        products={displayedItems}
        selectedIds={selectedIds}
        numColumns={numColumns}
        multiSelectMode={multiSelectMode}
        // onPress={handleItemPress}
        onLongPress={handleLongPress}
        onToggleSelect={handleToggleSelect}
        onEdit={handleEditPress}
        onDelete={handleDeleteSingle}
        searchQuery={query}
        onEndReached={handleLoadMore}
        ListFooterComponent={ListFooter}
      refreshing={refreshing}
      handleRefresh={handleRefresh}
      />

      {multiSelectMode && (
        <Animated.View
          entering={SlideInDown.duration(250)}
          exiting={SlideOutDown.duration(200)}
          style={styles.bottomBar}
        >
          <Pressable onPress={handleExitMultiSelect} style={styles.bottomBarClose}>
            <Icon name="close" size={22} color={colors.textSecondary} />
          </Pressable>

          <CustomText variant="bodyBold" style={styles.bottomBarCount}>
            {t('actions.selectedCount', { count: selectedIds.size })}
          </CustomText>

          <View style={{ flex: 1 }} />
          {/*Multi select button-- */}
          <Pressable onPress={handleSelectAll} style={styles.bottomBarAction}>
            <Icon name={allSelected ? 'deselect' : 'select-all'} size={22} color={colors.primary} />
          </Pressable>

          {/* Delete----/ */}
          <Pressable
            onPress={handleDeleteSelected}
            disabled={selectedIds.size === 0}
            style={styles.bottomBarAction}
          >
            <Icon name="delete" size={22} color={selectedIds.size > 0 ? colors.danger : colors.textMuted} />
          </Pressable>
        </Animated.View>
      )}

      <EditProductModal
        visible={!!editingProduct}
        product={editingProduct}
        onSave={handleSaveEdit}
        onCancel={handleCancelEdit}
      />

      <Toast visible={toastVisible} message={toastMessage} type="success" />
    </SafeAreaView>
  );
};

export default HomeScreen;



// ─── Step 1: Import ALL_PRODUCTS ──────────────────────────────
//
// import { ALL_PRODUCTS } from '../../data/products';
// import { ActivityIndicator } from 'react-native';
//
// ─── Step 2: Constants ────────────────────────────────────────
//
// const PAGE_SIZE = 10;
//
// ─── Step 3: State (replace current items state) ──────────────
//
// const [allItems] = useState<Product[]>(ALL_PRODUCTS);  // full 100 products
// const [page, setPage] = useState(1);
// const [isLoadingMore, setIsLoadingMore] = useState(false);
//
// ─── Step 4: Filtered items (from full dataset) ───────────────
//
// const filteredItems = useMemo<Product[]>(() => {
//   let filtered = filterProducts(allItems, activeQuery);
//
//   if (priceRange !== 'All') {
//     const range = priceRanges.find(r => r.label === priceRange);
//     if (range) {
//       filtered = filtered.filter(p => p.price >= range.min && p.price <= range.max);
//     }
//   }
//
//   if (selectedTag !== 'All') {
//     filtered = filtered.filter(p => p.tags.includes(selectedTag));
//   }
//
//   return sortProducts(filtered, sortState);
// }, [allItems, activeQuery, sortState, priceRange, selectedTag]);
//
// ─── Step 5: Paginated items (what FlatList actually renders) ─
//
// const displayedItems = useMemo<Product[]>(() => {
//   return filteredItems.slice(0, page * PAGE_SIZE);
// }, [filteredItems, page]);
//
// const hasMore = displayedItems.length < filteredItems.length;
//
// ─── Step 6: Reset page when filters change ───────────────────
//
// useEffect(() => {
//   setPage(1);
// }, [activeQuery, priceRange, selectedTag, sortState]);
//
// ─── Step 7: Load more handler ────────────────────────────────
//
// const handleLoadMore = useCallback(() => {
//   if (isLoadingMore || !hasMore) return;
//   setIsLoadingMore(true);
//
//   // Fake 500ms delay to show loading spinner (remove in production)
//   setTimeout(() => {
//     setPage(prev => prev + 1);
//     setIsLoadingMore(false);
//   }, 500);
// }, [isLoadingMore, hasMore]);
//
// ─── Step 8: Loading Footer Component ─────────────────────────
//
// const ListFooter = useCallback(() => {
//   if (!isLoadingMore) return null;
//   return (
//     <View style={{ paddingVertical: 20, alignItems: 'center' }}>
//       <ActivityIndicator size="small" color={colors.primary} />
//     </View>
//   );
// }, [isLoadingMore]);
//
// ─── Step 9: Update ProductList FlatList props ────────────────
//
// Add these props to ProductList's FlatList:
//
// <FlatList
//   ...existingProps
//   onEndReached={handleLoadMore}
//   onEndReachedThreshold={0.3}
//   ListFooterComponent={ListFooter}
// />
//
// ─── Step 10: Update header count to show progress ────────────
//
// <CustomText style={styles.sectionLabel}>
//   {displayedItems.length} of {filteredItems.length} {t('header.product')}
// </CustomText>
//
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━