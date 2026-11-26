import { NativeTabs } from 'expo-router/native-tabs';
import { useFocusStore } from '@/store/useFocusStore';

export default function AppTabs() {
  const theme = useFocusStore((state) => state.theme);
  const isDark = theme === 'dark';

  return (
    <NativeTabs
      backgroundColor={isDark ? '#09090B' : '#F4F4F5'}
      indicatorColor={isDark ? '#27272A' : '#E4E4E7'}
      labelStyle={{ selected: { color: isDark ? '#FAFAFA' : '#18181B' } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Studio</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="analytics">
        <NativeTabs.Trigger.Label>Analytics</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}