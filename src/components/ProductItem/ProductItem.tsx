import React, { memo, useState } from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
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
      {/* Selected accent stripe */}
      {selected && <View style={styles.selectedStripe} />}

      {/* ── Image ── */}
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

      {/* ── Content ── */}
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

        {/* Price badge */}
        <View style={styles.priceBadge}>
          <Icon name="sell" size={13} color={colors.price} />
          <Text style={styles.priceText}>${item.price.toFixed(2)}</Text>
        </View>

        {/* Tags */}
        <View style={styles.tagsRow}>
          {item.tags.map(tag => (
            <View key={tag} style={[styles.tag, { backgroundColor: getTagColor(tag) }]}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

      </View>
    </TouchableOpacity>
  );
});

export default ProductItem;
