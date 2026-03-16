import React, { memo } from 'react';
import { View, TouchableOpacity } from 'react-native';
import Checkbox from '../../common/Checkbox/Checkbox';
import CustomText from '../../common/CustomText/CustomText';
import { Product } from '../../types';
import { getTagColor } from '../../utils/tagColors';
import styles from './ProductItem.styles';

interface ProductItemProps {
  item: Product;
  selected: boolean;
  numColumns: number;
  onToggleSelect: (id: string) => void;
}

const ProductItem = memo(({ item, selected, numColumns, onToggleSelect }: ProductItemProps) => (
  <TouchableOpacity
    style={[
      styles.card,
      numColumns === 2 && styles.cardLandscape,
      selected && styles.cardSelected,
    ]}
    onPress={() => onToggleSelect(item.id)}
    activeOpacity={0.82}
  >
    <Checkbox
      checked={selected}
      onToggle={() => onToggleSelect(item.id)}
    />

    <View style={styles.content}>
      <CustomText variant="bodyBold" numberOfLines={2} style={styles.title}>
        {item.title}
      </CustomText>

      <CustomText variant="price" style={styles.price}>
        ${item.price.toFixed(2)}
      </CustomText>

      <View style={styles.tagsRow}>
        {item.tags.map(tag => (
          <View key={tag} style={[styles.tag, { backgroundColor: getTagColor(tag) }]}>
            <CustomText variant="tag">{tag}</CustomText>
          </View>
        ))}
      </View>
    </View>
  </TouchableOpacity>
));

export default ProductItem;
