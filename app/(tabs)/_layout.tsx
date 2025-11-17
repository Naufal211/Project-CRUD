import { Tabs } from 'expo-router';
import { Users, UserPlus } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#2563EB',
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Kontak',
          tabBarIcon: ({ color, size }) => (
            <Users size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="add-contact"
        options={{
          title: 'Tambah',
          tabBarIcon: ({ color, size }) => (
            <UserPlus size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="edit-contact"
        options={{
          href: null, // Sembunyikan dari tab bar
        }}
      />
      {/* ✅ TAMBAHAN: Route untuk profile screen */}
      <Tabs.Screen
        name="profile/[id]"
        options={{
          href: null, // Sembunyikan dari tab bar
        }}
      />
    </Tabs>
  );
}