import React, { memo, useCallback } from 'react';
import { FlatList, View } from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import ProductItem from '../ProductItem/ProductItem';
import CustomText from '../../common/CustomText/CustomText';
import { Product } from '../../types';
import { colors } from '../../styles/theme';
import styles from './ProductList.styles';

interface ProductListProps {
  products: Product[];
  selectedIds: Set<string>;
  numColumns: number;
  onToggleSelect: (id: string) => void;
  searchQuery: string;
}

const EmptyState = memo(({ searchQuery }: { searchQuery: string }) => {
  const charsLeft = 3 - searchQuery.trim().length;
  const isWaiting = searchQuery.trim().length > 0 && searchQuery.trim().length < 3;

  return (
    <View style={styles.emptyContainer}>
      <Icon name={isWaiting ? 'search' : 'inbox'} size={56} color={colors.borderMuted} />
      <CustomText variant="body" style={styles.emptyText}>
        {isWaiting
          ? `Type ${charsLeft} more character${charsLeft !== 1 ? 's' : ''} to search`
          : 'No products found'}
      </CustomText>
    </View>
  );
});

const ProductList = memo(({
  products,
  selectedIds,
  numColumns,
  onToggleSelect,
  searchQuery,
}: ProductListProps) => {
  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
      <ProductItem
        item={item}
        selected={selectedIds.has(item.id)}
        numColumns={numColumns}
        onToggleSelect={onToggleSelect}
      />
    ),
    [selectedIds, numColumns, onToggleSelect],
  );

  const keyExtractor = useCallback((item: Product) => item.id, []);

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
      ListEmptyComponent={<EmptyState searchQuery={searchQuery} />}
      showsVerticalScrollIndicator={false}
      removeClippedSubviews
      maxToRenderPerBatch={12}
      windowSize={10}
    />
  );
});

export default ProductList;
