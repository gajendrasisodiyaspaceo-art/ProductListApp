import React, { memo, useState, useRef, useCallback, useEffect } from 'react';
import { View, Pressable, Image, Text, I18nManager } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import Icon from '@react-native-vector-icons/material-icons';
import { useTranslation } from 'react-i18next';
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
  multiSelectMode: boolean;
  // onPress: (id: string) => void;
  onLongPress: (id: string) => void;
  onToggleSelect: (id: string) => void;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onSwipeableOpen?: (ref: Swipeable) => void;
}

const ProductItem = memo(({
  item,
  selected,
  numColumns,
  multiSelectMode,
  // onPress,
  onLongPress,
  onEdit,
  onDelete,
  onToggleSelect,
  onSwipeableOpen,
}: ProductItemProps) => {
  const { t } = useTranslation();
  const [imageError, setImageError] = useState(false);
  const isLandscape = numColumns === 2;
  const swipeableRef = useRef<Swipeable>(null);
  const checkboxProgress = useSharedValue(multiSelectMode ? 1 : 0);

  useEffect(() => {
    checkboxProgress.value = withTiming(multiSelectMode ? 1 : 0, { duration: 250 });
  }, [multiSelectMode, checkboxProgress]);

  const checkboxAnimStyle = useAnimatedStyle(() => ({
    width: checkboxProgress.value * 30,
    opacity: checkboxProgress.value,
    transform: [{ scale: checkboxProgress.value }],
    overflow: 'hidden' as const,
  }));

  // Card -selection toggle---
  const cardScale = useSharedValue(1);
  const cardAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
  }));

  // const handlePress = useCallback(() => {
  //   if (multiSelectMode) {
  //     cardScale.value = withSequence(withSpring(0.97), withSpring(1));
  //     onToggleSelect(item.id);
  //   } else {
  //     onPress(item.id);
  //   }
  // }, [multiSelectMode, onToggleSelect, onPress, item.id, cardScale]);

  const handleLongPress = useCallback(() => {
    onLongPress(item.id);
  }, [onLongPress, item.id]);

  const handleEdit = useCallback(() => {
    swipeableRef.current?.close();
    onEdit(item);
  }, [onEdit, item]);

  const handleDelete = useCallback(() => {
    swipeableRef.current?.close();
    onDelete(item.id);
  }, [onDelete, item.id]);

  const handleSwipeableOpen = useCallback(() => {
    if (swipeableRef.current && onSwipeableOpen) {
      onSwipeableOpen(swipeableRef.current);
    }
  }, [onSwipeableOpen]);

  const renderRightActions = useCallback(() => (
    <View style={styles.swipeActionsContainer}>
      {/* <Pressable style={[styles.swipeAction, styles.editAction]} onPress={handleEdit}> */}
      <Pressable style={[styles.swipeAction, styles.editAction]}>
        <Icon name="edit" size={20} color={colors.textInverse} />
        <Text style={styles.actionText}>{t('swipe.edit')}</Text>
      </Pressable>
      <Pressable style={[styles.swipeAction, styles.deleteAction]} onPress={handleDelete}>
        <Icon name="delete" size={20} color={colors.textInverse} />
        <Text style={styles.actionText}>{t('swipe.delete')}</Text>
      </Pressable>
    </View>
  ), [handleEdit, handleDelete, t]);

  const renderLeftActions = useCallback(() => (
    <View style={styles.swipeActionsContainer}>
      <Pressable style={[styles.swipeAction, styles.deleteAction]} onPress={handleDelete}>
        <Icon name="delete" size={20} color={colors.textInverse} />
        <Text style={styles.actionText}>{t('swipe.delete')}</Text>
      </Pressable>
      <Pressable style={[styles.swipeAction, styles.editAction]} onPress={handleEdit}>
        <Icon name="edit" size={20} color={colors.textInverse} />
        <Text style={styles.actionText}>{t('swipe.edit')}</Text>
      </Pressable>
    </View>
  ), [handleEdit, handleDelete, t]);

  useEffect(() => {
    if (multiSelectMode) {
      swipeableRef.current?.close();
    }
  }, [multiSelectMode]);

  const isRTL = I18nManager.isRTL;

  return (
    <Swipeable
      ref={swipeableRef}
      renderRightActions={isRTL ? undefined : renderRightActions}
      renderLeftActions={isRTL ? renderLeftActions : undefined}
      rightThreshold={40}
      leftThreshold={40}
      overshootRight={false}
      overshootLeft={false}
      friction={2}
      enabled={!multiSelectMode}
      onSwipeableOpen={handleSwipeableOpen}
      containerStyle={[styles.swipeableContainer, isLandscape && styles.swipeableContainerLandscape]}
    >
      <Animated.View style={cardAnimStyle}>
        <Pressable
          style={[
            styles.card,
            isLandscape && styles.cardLandscape,
            selected && styles.cardSelected,
          ]}
          // onPress={handlePress}
          onLongPress={handleLongPress}
          delayLongPress={400}
        >
        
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

          <View style={styles.content}>
            <View style={styles.titleRow}>
              <Animated.View style={checkboxAnimStyle}>
                <Checkbox
                  checked={selected}
                  onToggle={() => onToggleSelect(item.id)}
                  size={22}
                />
              </Animated.View>
              <CustomText variant="bodyBold" numberOfLines={2} style={styles.title}>
                {item.title}
              </CustomText>
            </View>

            <View style={styles.priceBadge}>
              <Text style={styles.priceText}>${item.price.toFixed(2)}</Text>
            </View>

            <View style={styles.tagsRow}>
              {item.tags.map(tag => (
                <View key={tag} style={[styles.tag, { backgroundColor: getTagColor(tag) }]}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        </Pressable>
      </Animated.View>
    </Swipeable>
  );
});

export default ProductItem;
