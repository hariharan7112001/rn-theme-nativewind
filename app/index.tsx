import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import ThemeSelector from "../components/ThemeSelector";
import ThemeToggle from "../components/ThemeToggle";
import { useTheme } from "../contexts/ThemeContext";

export default function Index() {
  const { isDark, theme } = useTheme();
  const [showThemeSelector, setShowThemeSelector] = useState(false);

  const demoColors = [
    { name: 'Primary', color: isDark ? '#0A84FF' : '#007AFF' },
    { name: 'Secondary', color: isDark ? '#5E5CE6' : '#5856D6' },
    { name: 'Success', color: isDark ? '#30D158' : '#34C759' },
    { name: 'Warning', color: isDark ? '#FF9F0A' : '#FF9500' } ,
    { name: 'Error', color: isDark ? '#FF453A' : '#FF3B30' },
  ];

  return (
    <View className={`flex-1 ${isDark ? 'bg-dark-background' : 'bg-light-background'}`}>
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="items-center mb-8">
          <Text className={`text-3xl font-bold mb-2 ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
            Theme Demo
          </Text>
          <Text className={`text-lg ${isDark ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
            Current theme: {theme.charAt(0).toUpperCase() + theme.slice(1)}
          </Text>
        </View>

        {/* Theme Controls */}
        <View className={`rounded-2xl p-6 mb-6 ${isDark ? 'bg-dark-card border border-dark-border' : 'bg-light-card border border-light-border'}`}>
          <Text className={`text-xl font-semibold mb-4 ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
            Theme Controls
          </Text>
          
          <View className="flex-row justify-around items-center mb-4">
            <ThemeToggle size="large" />
            <View className="items-center">
              <Text className={`text-sm ${isDark ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                Quick Toggle
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => setShowThemeSelector(true)}
            className={`rounded-xl p-4 ${isDark ? 'bg-dark-surface border border-dark-border' : 'bg-light-surface border border-light-border'}`}
            activeOpacity={0.7}
          >
            <Text className={`text-center font-medium ${isDark ? 'text-dark-primary' : 'text-light-primary'}`}>
              Choose Theme Options
            </Text>
          </TouchableOpacity>
        </View>

        {/* Color Palette */}
        <View className={`rounded-2xl p-6 mb-6 ${isDark ? 'bg-dark-card border border-dark-border' : 'bg-light-card border border-light-border'}`}>
          <Text className={`text-xl font-semibold mb-4 ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
            Color Palette
          </Text>
          
          <View className="flex-row flex-wrap justify-between">
            {demoColors.map((colorData, index) => (
              <View key={index} className="items-center mb-4 w-[30%]">
                <View
                  className="w-16 h-16 rounded-2xl mb-2"
                  style={{ backgroundColor: colorData.color }}
                />
                <Text className={`text-sm font-medium ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                  {colorData.name}
                </Text>
                <Text className={`text-xs ${isDark ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                  {colorData.color}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Sample Content */}
        <View className={`rounded-2xl p-6 ${isDark ? 'bg-dark-card border border-dark-border' : 'bg-light-card border border-light-border'}`}>
          <Text className={`text-xl font-semibold mb-4 ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
            Sample Content
          </Text>
          
          <View className="space-y-4">
            <Text className={`text-base ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
              This is how your app content will look with the current theme. The text colors, 
              backgrounds, and UI elements automatically adapt to your chosen theme.
            </Text>
            
            <Text className={`text-sm ${isDark ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
              Secondary text maintains good contrast and readability in both light and dark modes.
            </Text>

            <View className={`rounded-xl p-4 ${isDark ? 'bg-dark-surface' : 'bg-light-surface'}`}>
              <Text className={`text-sm ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                Cards and surfaces also adapt automatically to provide the best user experience.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <ThemeSelector
        visible={showThemeSelector}
        onClose={() => setShowThemeSelector(false)}
      />
    </View>
  );
}
