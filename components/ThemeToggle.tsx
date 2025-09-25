import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface ThemeToggleProps {
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ 
  size = 'medium', 
  showLabel = true 
}) => {
  const { isDark, toggleTheme, theme } = useTheme();

  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-10 h-10',
    large: 'w-12 h-12',
  };

  const iconSizes = {
    small: 16,
    medium: 20,
    large: 24,
  };

  const getThemeIcon = () => {
    if (theme === 'system') {
      return 'phone-portrait-outline';
    }
    return isDark ? 'sunny-outline' : 'moon-outline';
  };

  const getThemeLabel = () => {
    if (theme === 'system') return 'System';
    return isDark ? 'Light' : 'Dark';
  };

  return (
    <View className="items-center">
      <TouchableOpacity
        onPress={toggleTheme}
        className={`${sizeClasses[size]} rounded-full bg-primary items-center justify-center shadow-sm`}
        style={{
          backgroundColor: isDark ? '#0A84FF' : '#007AFF',
        }}
        activeOpacity={0.7}
      >
        <Ionicons
          name={getThemeIcon() as any}
          size={iconSizes[size]}
          color="white"
        />
      </TouchableOpacity>
      {showLabel && (
        <Text className="text-xs text-text-secondary mt-1 font-medium">
          {getThemeLabel()}
        </Text>
      )}
    </View>
  );
};

export default ThemeToggle;
