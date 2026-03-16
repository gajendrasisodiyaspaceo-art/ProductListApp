import React, { memo, useCallback } from 'react';
import { FlatList, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Icon from '@react-native-vector-icons/material-icons';
import ProductItem from '../ProductItem/ProductItem';
import CustomText from '../../common/CustomText/CustomText';
import { Product } from '../../types';
import { MIN_SEARCH_LENGTH } from '../../utils/searchUtils';
import { colors } from '../../styles/theme';
import styles from './ProductList.styles';

interface ProductListProps {
  products:       Product[];
  selectedIds:    Set<string>;
  numColumns:     number;
  onToggleSelect: (id: string) => void;
  searchQuery:    string;
}

interface EmptyStateProps {
  searchQuery: string;
}

const EmptyState = memo(({ searchQuery }: EmptyStateProps) => {
  const { t } = useTranslation();
  const trimmed   = searchQuery.trim();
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

  const renderEmpty = useCallback(
    () => <EmptyState searchQuery={searchQuery} />,
    [searchQuery],
  );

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
      removeClippedSubviews
      maxToRenderPerBatch={12}
      windowSize={10}
    />
  );
});

export default ProductList;
