import { Stack } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { Appbar, Avatar, Card, IconButton, Text } from 'react-native-paper';
import styles from './AppStyles'; // Pastikan file AppStyles.tsx kamu sudah diupdate (lihat di bawah)
import userData from './data.json'; // Pastikan path data.json benar

// ✅ Menggunakan warna premium Aegis Call
const AEGIS_NAVY = '#003B71';
const BACKGROUND_GREY = '#F1F5F9'; // Warna background premium

export default function App() {
  return (
    <View style={styles.appContainer}>
      {/* 1. Rombak Total Header: Material Appbar */}
      <Stack.Screen options={{ headerShown: false }} />
      <Appbar.Header elevated style={styles.appbarHeader}>
        <Appbar.Content title="VIP Aegis Call" titleStyle={styles.appbarTitle} />
        <Appbar.Action icon="magnify" color="#fff" onPress={() => {}} />
        <Appbar.Action icon="dots-vertical" color="#fff" onPress={() => {}} />
      </Appbar.Header>

      {/* 2. Rombak Total Container: Modern ScrollView */}
      <ScrollView contentContainerStyle={styles.layarUtama} style={styles.scrollView}>
        {/* Banner Ringkasan (Optional - Tambah Nilai Profesional) */}
        <View style={styles.summaryBanner}>
          <Text variant="titleMedium" style={styles.summaryText}>Total Member Terverifikasi</Text>
          <Text variant="displaySmall" style={styles.summaryCount}>{userData.length}</Text>
        </View>
        
        <Text variant="labelLarge" style={styles.sectionHeader}>Daftar Pengguna</Text>

        {userData.map((user, index) => (
          // 3. Rombak Total Card: Premium Card & Layout
          <Card key={index} style={styles.cardPremium} mode="elevated" onPress={() => {}}>
            <View style={styles.cardInternalLayout}>
              {/* Avatar: Round & Subtle Ring */}
              <Avatar.Image size={60} source={{ uri: user.photo_url }} style={styles.avatarRing} />
              
              {/* Text details container (Hierarki Visual) */}
              <View style={styles.detailsContainer}>
                <Text variant="titleMedium" style={styles.userNamePremium}>{user.name}</Text>
                <Text variant="bodyMedium" style={styles.userEmailPremium}>{user.email}</Text>
              </View>
              
              {/* 4. Rombak Total: Tambah Interaction Cue (Chevron Icon) */}
              <IconButton icon="chevron-right" size={24} iconColor="#94A3B8" />
            </View>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}