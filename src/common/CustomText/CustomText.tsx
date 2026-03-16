import React, { memo } from 'react';
import { Text, TextProps } from 'react-native';
import styles from './CustomText.styles';

type Variant = 'heading' | 'subheading' | 'body' | 'bodyBold' | 'caption' | 'captionBold' | 'small' | 'tag' | 'price';

interface CustomTextProps extends TextProps {
  variant?: Variant;
}

const CustomText = memo(({ variant = 'body', style, children, ...rest }: CustomTextProps) => (
  <Text style={[styles[variant], style]} {...rest}>
    {children}
  </Text>
));

export default CustomText;
