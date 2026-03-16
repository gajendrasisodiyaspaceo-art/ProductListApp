import React, { useEffect, useRef, memo } from 'react';
import { Animated } from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import CustomText from '../CustomText/CustomText';
import { colors } from '../../styles/theme';
import styles from './Toast.styles';

type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  visible: boolean;
  message: string;
  type?: ToastType;
}

const TOAST_CONFIG: Record<ToastType, { icon: string; color: string }> = {
  success: { icon: 'check-circle', color: colors.success },
  error:   { icon: 'error',        color: colors.danger  },
  info:    { icon: 'info',         color: colors.primary },
};

const Toast = memo(({ visible, message, type = 'success' }: ToastProps) => {
  const opacity    = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity,    { toValue: 1,  duration: 260, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0,  duration: 260, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(opacity,    { toValue: 0,  duration: 200, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 24, duration: 200, useNativeDriver: true }),
      ]).start();
    }
  }, [visible, opacity, translateY]);

  const { icon, color } = TOAST_CONFIG[type];

  return (
    <Animated.View
      style={[styles.container, styles[type], { opacity, transform: [{ translateY }] }]}
      pointerEvents="none"
    >
      <Icon name={icon} size={18} color={color} />
      <CustomText variant="captionBold" style={styles.message}>
        {message}
      </CustomText>
    </Animated.View>
  );
});

export default Toast;
