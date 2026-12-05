import React from 'react';
import { Image } from 'expo-image';

interface BrandLogoProps {
    height?: number;
    color?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ height = 22, color = '#000000' }) => {
    const width = Math.round(height * (1197 / 192));

    return (
        <Image
            source={require('./logo.svg')}
            style={{ width, height }}
            contentFit="contain"
            tintColor={color}
        />
    );
};
