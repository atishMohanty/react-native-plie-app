import React from 'react';
import {
    View,
    StatusBar,
    StyleSheet,
    useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AppBaseView = ({ children, style }) => {
    const isDarkMode = useColorScheme() === 'dark';

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
            />
            <View style={[styles.container, style]}>
                {children}
            </View>
        </SafeAreaView>
    );
};

export default AppBaseView;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        flex: 1,
        paddingHorizontal: 16
    },
});
