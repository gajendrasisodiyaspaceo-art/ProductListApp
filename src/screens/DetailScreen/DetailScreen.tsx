import React, { useState } from 'react';
import { View, Image, Pressable, ScrollView, Text, I18nManager } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Icon from '@react-native-vector-icons/material-icons';
import { useTranslation } from 'react-i18next';
import CustomText from '../../common/CustomText/CustomText';
import { getTagColor } from '../../utils/tagColors';
import { colors } from '../../styles/theme';
import { RootStackParamList } from '../../navigation/types';
import styles from './DetailScreen.styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

const DetailScreen = ({ route }: Props) => {
  const { product } = route.params;
  const navigation = useNavigation();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const [imageError, setImageError] = useState(false);
  const isRTL = I18nManager.isRTL;

  return (
    <View style={styles.root}>
      <Pressable
        onPress={() => navigation.goBack()}
        style={[styles.backButton, { top: insets.top + 10 }]}
      >
        <Icon
          name={isRTL ? 'arrow-forward' : 'arrow-back'}
          size={24}
          color={colors.text}
        />
      </Pressable>

      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          {imageError ? (
            <View style={styles.imageFallback}>
              <Icon name="image-not-supported" size={48} color={colors.borderMuted} />
            </View>
          ) : (
            <Image
              source={product.image}
              style={styles.image}
              resizeMode="cover"
              onError={() => setImageError(true)}
            />
          )}
        </View>

        <View style={styles.content}>
          <CustomText style={styles.title}>{product.title}</CustomText>

          <View style={styles.priceBadge}>
            <Text style={styles.priceText}>${product.price.toFixed(2)}</Text>
          </View>

          <Text style={styles.sectionTitle}>{t('detail.tags')}</Text>
          <View style={styles.tagsRow}>
            {product.tags.map(tag => (
              <View key={tag} style={[styles.tag, { backgroundColor: getTagColor(tag) }]}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>{t('detail.info')}</Text>

          <View style={styles.detailRow}>
            <Icon name="local-offer" size={18} color={colors.textMuted} />
            <Text style={styles.detailLabel}>{t('detail.id')}</Text>
            <Text style={styles.detailValue}>#{product.id}</Text>
          </View>

          <View style={styles.detailRow}>
            <Icon name="category" size={18} color={colors.textMuted} />
            <Text style={styles.detailLabel}>{t('detail.category')}</Text>
            <Text style={styles.detailValue}>{product.tags[0]}</Text>
          </View>

          <View style={styles.detailRow}>
            <Icon name="inventory-2" size={18} color={colors.textMuted} />
            <Text style={styles.detailLabel}>{t('detail.status')}</Text>
            <Text style={[styles.detailValue, { color: colors.success }]}>
              {t('detail.inStock')}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default DetailScreen;
