import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useFloatingTabBarHeight() {
  const insets = useSafeAreaInsets();
  
  // Match the calculations from FloatingTabBar
  const tabBarHeight = 72;
  const bottomOffset = insets.bottom + 16;
  const totalHeight = tabBarHeight + bottomOffset;
  
  return totalHeight;
}