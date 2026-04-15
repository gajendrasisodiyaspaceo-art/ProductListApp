import React, { memo, useCallback, useRef } from 'react';
import { View } from 'react-native';
import { FlatList, RefreshControl } from 'react-native-gesture-handler';
import { useTranslation } from 'react-i18next';
import { Swipeable } from 'react-native-gesture-handler';
import Icon from '@react-native-vector-icons/material-icons';
import ProductItem from '../ProductItem/ProductItem';
import CustomText from '../../common/CustomText/CustomText';
import { Product } from '../../types';
import { MIN_SEARCH_LENGTH } from '../../utils/searchUtils';
import { colors } from '../../styles/theme';
import styles from './ProductList.styles';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ProductListProps {
  products: Product[];
  selectedIds: Set<string>;
  numColumns: number;
  multiSelectMode: boolean;
  // onPress: (id: string) => void;
  onLongPress: (id: string) => void;
  onToggleSelect: (id: string) => void;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  searchQuery: string;
  onEndReached: () => void;
  ListFooterComponent?: any;
  refreshing:      boolean;
  handleRefresh:   () => void;
}

interface EmptyStateProps {
  searchQuery: string;
}

const EmptyState = memo(({ searchQuery }: EmptyStateProps) => {
  const { t } = useTranslation();
  const trimmed = searchQuery.trim();
  const isWaiting = trimmed.length > 0 && trimmed.length < MIN_SEARCH_LENGTH;
  const charsLeft = MIN_SEARCH_LENGTH - trimmed.length;

  return (
    <View style={styles.emptyContainer}>
      <Icon
        name={isWaiting ? 'search' : 'inbox'}
        size={56}
        color={colors.borderMuted}
      />
      <CustomText variant="body" style={styles.emptyText}>
        {isWaiting
          ? t('empty.searching', { count: charsLeft })
          : t('empty.noProducts')}
      </CustomText>
    </View>
  );
});

const ProductList = memo(({
  products,
  selectedIds,
  numColumns,
  multiSelectMode,
  // onPress,
  onLongPress,
  onToggleSelect,
  onEdit,
  onDelete,
  searchQuery,
  onEndReached,
  ListFooterComponent,
  refreshing,
  handleRefresh,
}: ProductListProps) => {
  const openSwipeableRef = useRef<Swipeable | null>(null);

  const handleSwipeableOpen = useCallback((ref: Swipeable) => {
    if (openSwipeableRef.current && openSwipeableRef.current !== ref) {
      openSwipeableRef.current.close();
    }
    openSwipeableRef.current = ref;
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
     
      <ProductItem
        item={item}
        selected={selectedIds.has(item.id)}
        numColumns={numColumns}
        multiSelectMode={multiSelectMode}
        // onPress={onPress}
        onLongPress={onLongPress}
        onToggleSelect={onToggleSelect}
        onEdit={onEdit}
        onDelete={onDelete}
        onSwipeableOpen={handleSwipeableOpen}
      />
   
    ),
    [selectedIds, numColumns, multiSelectMode, onLongPress, onToggleSelect, onEdit, onDelete, handleSwipeableOpen],
  );

  const keyExtractor = useCallback((item: Product) => item.id, []);

  const renderEmpty = useCallback(
    () => <EmptyState searchQuery={searchQuery} />,
    [searchQuery],
  );
  {/* <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 15 }}>
        {priceRanges.map((item) => (
          <Pressable
            key={item.label}
            onPress={() => setPriceRange(item.label)}
            style={{
              paddingHorizontal: 14,
              paddingVertical: 8,
              margin: 4,
              backgroundColor: priceRange === item.label ? colors.primary : colors.surface,
              borderRadius: 20,
            }}
          >
            <CustomText
              variant="small"
              style={{ color: priceRange === item.label ? '#fff' : colors.textSecondary }}
            >
              {item.label}
            </CustomText>
          </Pressable>
        ))}
      </View> */}
  return (
    <FlatList<Product>
      key={`cols-${numColumns}`}
      data={products}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      numColumns={numColumns}
      contentContainerStyle={[
        styles.listContent,
        products.length === 0 && styles.listContentEmpty,
      ]}
      columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined}
      ListEmptyComponent={renderEmpty}
      showsVerticalScrollIndicator={false}
      removeClippedSubviews={false}
      maxToRenderPerBatch={12}
      windowSize={10}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.3}
      refreshControl={
            <RefreshControl 
            refreshing={refreshing} 
            onRefresh={handleRefresh} 
            />
          }
      // ListFooterComponent={ListFooterComponent}
  
    />
  );
});

export default ProductList;
