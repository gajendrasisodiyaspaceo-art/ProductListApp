import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../common/CustomButton/CustomButton';
import { Product } from '../../types';
import { colors } from '../../styles/theme';
import styles from './EditProductModal.styles';

interface EditProductModalProps {
  visible: boolean;
  product: Product | null;
  onSave: (id: string, title: string, price: number) => void;
  onCancel: () => void;
}

const EditProductModal = ({ visible, product, onSave, onCancel }: EditProductModalProps) => {
  const { t } = useTranslation();
  const [title, setTitle] = useState('');
  const [priceStr, setPriceStr] = useState('');
  const [titleError, setTitleError] = useState('');
  const [priceError, setPriceError] = useState('');

  useEffect(() => {
    if (product) {
      setTitle(product.title);
      setPriceStr(product.price.toString());
      setTitleError('');
      setPriceError('');
    }
  }, [product]);

  const handleSave = () => {
    let valid = true;

    if (!title.trim()) {
      setTitleError(t('edit.titleRequired'));
      valid = false;
    } else {
      setTitleError('');
    }

    const parsed = parseFloat(priceStr);
    if (isNaN(parsed) || parsed <= 0) {
      setPriceError(t('edit.invalidPrice'));
      valid = false;
    } else {
      setPriceError('');
    }

    if (valid && product) {
      onSave(product.id, title.trim(), parsed);
    }
  };

  if (!product) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onCancel}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Pressable style={{ flex: 1 }} onPress={onCancel} />

        <View style={styles.sheet}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>{t('edit.title')}</Text>
            <TouchableOpacity onPress={onCancel} style={styles.closeButton}>
              <Icon name="close" size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.thumbnailRow}>
            <Image source={product.image} style={styles.thumbnail} resizeMode="cover" />
            <Text style={styles.thumbnailTitle} numberOfLines={1}>
              {product.title}
            </Text>
          </View>

          <Text style={styles.label}>{t('edit.titleLabel')}</Text>
          <TextInput
            style={[styles.input, titleError ? styles.inputError : null]}
            value={title}
            onChangeText={setTitle}
            placeholder={t('edit.titleLabel')}
            placeholderTextColor={colors.textPlaceholder}
          />
          {titleError ? <Text style={styles.errorText}>{titleError}</Text> : null}

          <View style={styles.fieldGap} />

          <Text style={styles.label}>{t('edit.priceLabel')}</Text>
          <TextInput
            style={[styles.input, priceError ? styles.inputError : null]}
            value={priceStr}
            onChangeText={setPriceStr}
            keyboardType="decimal-pad"
            placeholder={t('edit.priceLabel')}
            placeholderTextColor={colors.textPlaceholder}
          />
          {priceError ? <Text style={styles.errorText}>{priceError}</Text> : null}

          <View style={styles.buttonRow}>
            <CustomButton
              label={t('edit.cancel')}
              variant="outline"
              onPress={onCancel}
              containerStyle={styles.buttonFlex}
            />
            <CustomButton
              label={t('edit.save')}
              variant="primary"
              onPress={handleSave}
              containerStyle={styles.buttonFlex}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default EditProductModal;
