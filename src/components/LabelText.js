import React from 'react';
import { Text, StyleSheet } from 'react-native';
import Colors from '../theme';

const LabelText = ({
    children,
    type = 'body1',
    color = 'text',
    style,
}) => {

    const getTextStyle = () => {
        switch (type) {
            case 'h1':
                return styles.h1;
            case 'h2':
                return styles.h2;
            case 'h3':
                return styles.h3;
            case 'body1':
                return styles.body1;
            case 'body2':
                return styles.body2;
            case 'body3':
                return styles.body3;
            default:
                return styles.body1;
        }
    };

    // ✅ Correct color usage
    const textColor = Colors[color] || Colors.text;

    return (
        <Text style={[getTextStyle(), { color: textColor }, style]}>
            {children}
        </Text>
    );
};


export default LabelText;

const styles = StyleSheet.create({
    h1: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    h2: {
        fontSize: 18,
        fontWeight: '600',
    },
    h3: {
        fontSize: 16,
        fontWeight: '600',
    },
    body1: {
        fontSize: 14,
    },
    body2: {
        fontSize: 13,
    },
    body3: {
        fontSize: 12,
    },
});
