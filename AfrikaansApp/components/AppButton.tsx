import React from 'react';
import { Pressable, Text } from 'react-native';
import { styles } from './Styles';

type Props = {
    label: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary';
};

//Creating resuable button used on every screen
export default function AppButton({ label, onPress, variant = 'prinary' }: Props) {
    const isSecondary = variant === 'secondary';
    return (
        <Pressable onPress={onPress} style={[styles.button, isSecondary && styles.buttonSecondary]}>
            <Text style={[styles,buttonText, isSecondary && styles.buttonTextSecondary]}>{label}</Text>
        </Pressable>
    );
}