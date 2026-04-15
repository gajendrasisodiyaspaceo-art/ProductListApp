import React, { memo } from 'react';
import { TouchableOpacity, TouchableOpacityProps, ViewStyle, TextStyle } from 'react-native';
import CustomText from '../CustomText/CustomText';
import styles from './CustomButton.styles';

type ButtonVariant = 'primary' | 'success' | 'danger' | 'outline' | 'ghost';

interface CustomButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: ButtonVariant;
  containerStyle?: ViewStyle;
  labelStyle?: TextStyle;
  leftIcon?: React.ReactNode;
dataEmpty?: boolean;
}

const CustomButton = memo(({
  label,
  variant = 'outline',
  containerStyle,
  labelStyle,
  leftIcon,
  disabled,
  
  ...rest
}: CustomButtonProps) => (
  <TouchableOpacity
    style={[
      styles.base,
      styles[variant],
      disabled && styles.disabled,
      containerStyle,
    ]}
    disabled={disabled}
    activeOpacity={0.78}
    {...rest}
  >
    {leftIcon}
    <CustomText
      variant="captionBold"
      style={[styles[`${variant}Text` as keyof typeof styles], labelStyle]}
    >
      {label}
    </CustomText>
  </TouchableOpacity>
));

export default CustomButton;
