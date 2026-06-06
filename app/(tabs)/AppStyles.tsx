import { StyleSheet } from "react-native";

// Palet warna modern untuk UMN IF670
const AEGIS_NAVY = '#003B71';
const TEXT_PRIMARY = '#1E293B';
const TEXT_SECONDARY = '#64748B';
const BACKGROUND_LIGHT = '#F1F5F9';

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
  },
  // Style Appbar Baru
  appbarHeader: {
    backgroundColor: AEGIS_NAVY,
  },
  appbarTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  // Style ScrollView Baru
  scrollView: {
    backgroundColor: BACKGROUND_LIGHT,
  },
  layarUtama: {
    padding: 20,
    paddingBottom: 40,
  },
  // Style Banner Baru
  summaryBanner: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    elevation: 3,
    alignItems: 'center',
    borderColor: '#E2E8F0',
    borderWidth: 1,
  },
  summaryText: {
    color: TEXT_SECONDARY,
    marginBottom: 8,
  },
  summaryCount: {
    fontWeight: 'bold',
    color: AEGIS_NAVY,
  },
  sectionHeader: {
    color: TEXT_SECONDARY,
    marginBottom: 16,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  // ✅ Rombak Total Style Kartu: Jauh lebih Premium
  cardPremium: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 16,
    // Menggunakan shadow/elevasi Material Design, bukan border kaku
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  cardInternalLayout: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  // Style Avatar Baru: Round & Subtle Ring
  avatarRing: {
    borderWidth: 3,
    borderColor: '#E2E8F0',
    backgroundColor: 'transparent',
  },
  // Style Details Baru: Hierarki Visual
  detailsContainer: {
    flex: 1, // Mengambil sisa ruang kosong
    marginLeft: 16,
    justifyContent: 'center',
  },
  userNamePremium: {
    fontWeight: 'bold',
    color: AEGIS_NAVY, // Menggunakan warna Aegis untuk nama
    marginBottom: 2,
    letterSpacing: 0.3,
  },
  userEmailPremium: {
    color: TEXT_SECONDARY,
    fontSize: 14,
  },
});

export default styles;