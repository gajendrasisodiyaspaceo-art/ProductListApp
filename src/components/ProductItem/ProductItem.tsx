import React, { memo, useState } from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import Checkbox from '../../common/Checkbox/Checkbox';
import CustomText from '../../common/CustomText/CustomText';
import { Product } from '../../types';
import { getTagColor } from '../../utils/tagColors';
import { colors } from '../../styles/theme';
import styles from './ProductItem.styles';

interface ProductItemProps {
  item: Product;
  selected: boolean;
  numColumns: number;
  onToggleSelect: (id: string) => void;
}

const ProductItem = memo(({ item, selected, numColumns, onToggleSelect }: ProductItemProps) => {
  const [imageError, setImageError] = useState(false);
  const isLandscape = numColumns === 2;

  return (
    <TouchableOpacity
      style={[
        styles.card,
        isLandscape && styles.cardLandscape,
        selected && styles.cardSelected,
      ]}
      onPress={() => onToggleSelect(item.id)}
      activeOpacity={0.88}
    >
      {/* Selected stripe */}
      {selected && <View style={styles.selectedStripe} />}

      {/* Product Image */}
      <View style={[styles.imageWrapper, isLandscape && styles.imageWrapperLandscape]}>
        {imageError ? (
          <View style={styles.imageFallback}>
            <Icon name="image-not-supported" size={28} color={colors.borderMuted} />
          </View>
        ) : (
          <Image
            source={item.image}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        )}
      </View>

      {/* Right Content */}
      <View style={styles.content}>
        {/* Title + Checkbox */}
        <View style={styles.titleRow}>
          <CustomText variant="bodyBold" numberOfLines={2} style={styles.title}>
            {item.title}
          </CustomText>
          <Checkbox
            checked={selected}
            onToggle={() => onToggleSelect(item.id)}
            size={22}
          />
        </View>

        {/* Price */}
        <CustomText variant="price" style={styles.price}>
          ${item.price.toFixed(2)}
        </CustomText>

        {/* Tags */}
        <View style={styles.tagsRow}>
          {item.tags.map(tag => (
            <View key={tag} style={[styles.tag, { backgroundColor: getTagColor(tag) }]}>
              <CustomText variant="tag">{tag}</CustomText>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
});

export default ProductItem;
