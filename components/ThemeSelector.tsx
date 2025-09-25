import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface ThemeSelectorProps {
  visible: boolean;
  onClose: () => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ visible, onClose }) => {
  const { theme, setTheme, isDark } = useTheme();

  const themes = [
    { key: 'light', label: 'Light', icon: 'sunny-outline' },
    { key: 'dark', label: 'Dark', icon: 'moon-outline' },
    { key: 'system', label: 'System', icon: 'phone-portrait-outline' },
  ] as const;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        className="flex-1 bg-black/50 items-center justify-center"
        activeOpacity={1}
        onPress={onClose}
      >
        <View
          className="bg-card rounded-2xl p-6 mx-4 shadow-lg border border-border"
          style={{
            minWidth: 280,
          }}
        >
          <Text className="text-lg font-semibold text-text mb-4 text-center">
            Choose Theme
          </Text>
          
          {themes.map((themeOption) => (
            <TouchableOpacity
              key={themeOption.key}
              onPress={() => {
                setTheme(themeOption.key);
                onClose();
              }}
              className={`flex-row items-center p-4 rounded-xl mb-2 ${
                theme === themeOption.key 
                  ? 'bg-primary/10 border border-primary' 
                  : 'bg-surface'
              }`}
              activeOpacity={0.7}
            >
              <View
                className={`w-10 h-10 rounded-full items-center justify-center mr-3 ${
                  theme === themeOption.key 
                    ? 'bg-primary' 
                    : 'bg-surface border border-border'
                }`}
              >
                <Ionicons
                  name={themeOption.icon as any}
                  size={20}
                  color={theme === themeOption.key ? 'white' : (isDark ? '#8E8E93' : '#000000')}
                />
              </View>
              
              <View className="flex-1">
                <Text className={`font-medium ${
                  theme === themeOption.key ? 'text-primary' : 'text-text'
                }`}>
                  {themeOption.label}
                </Text>
                <Text className="text-sm text-text-secondary">
                  {themeOption.key === 'system' 
                    ? 'Follows system settings' 
                    : `${themeOption.label} theme`
                  }
                </Text>
              </View>
              
              {theme === themeOption.key && (
                <Ionicons
                  name="checkmark-circle"
                  size={24}
                  color="#007AFF"
                />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default ThemeSelector;
