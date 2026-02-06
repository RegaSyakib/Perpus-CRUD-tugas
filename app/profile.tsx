import { useRouter } from 'expo-router';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ProfileScreen() {
  const router = useRouter();
  
  const profileData = {
    namaLengkap: 'Rega Syakib Ramadhan',
    email: 'regasyakib138@gmail.com',
    nomorTelpon: '085781740727',
    alamat: 'Depok, Jawa Barat',
  };

  const handleLogout = () => {
    // Handle logout action
    console.log('Logout pressed');
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.push('/');
            }
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.backButtonText}>← Kembali</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          {/* Profile Avatar */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <View style={styles.avatarIcon}>
                <View style={styles.head} />
                <View style={styles.body} />
              </View>
            </View>
          </View>

          {/* Profile Information */}
          <View style={styles.infoContainer}>
            {/* Nama Lengkap */}
            <View style={styles.row}>
              <View style={styles.infoBox}>
                <Text style={styles.label}>Nama Lengkap</Text>
                <Text style={styles.value}>{profileData.namaLengkap}</Text>
              </View>

              {/* Email */}
              <View style={styles.infoBox}>
                <Text style={styles.label}>Email</Text>
                <Text style={styles.value}>{profileData.email}</Text>
              </View>
            </View>

            {/* Nomor Telpon */}
            <View style={styles.row}>
              <View style={styles.infoBox}>
                <Text style={styles.label}>Nomor Telpon</Text>
                <Text style={styles.value}>{profileData.nomorTelpon}</Text>
              </View>

              {/* Alamat */}
              <View style={styles.infoBox}>
                <Text style={styles.label}>Alamat</Text>
                <Text style={styles.value}>{profileData.alamat}</Text>
              </View>
            </View>
          </View>

          {/* Logout Button */}
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.8}
          >
            <Text style={styles.logoutButtonText}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8eef5',
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  backButton: {
    alignSelf: 'flex-start',
  },
  backButtonText: {
    fontSize: 16,
    color: '#3b82f6',
    fontWeight: '600',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 3,
    borderColor: '#3b82f6',
    padding: 40,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },

  // Avatar
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  head: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#9ca3af',
    marginBottom: 4,
  },
  body: {
    width: 40,
    height: 24,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderWidth: 2,
    borderColor: '#9ca3af',
    borderBottomWidth: 0,
  },

  // Info Container
  infoContainer: {
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  infoBox: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    borderRadius: 6,
    padding: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 6,
  },
  value: {
    fontSize: 14,
    color: '#4b5563',
    fontWeight: '400',
  },

  // Logout Button
  logoutButton: {
    backgroundColor: '#1e293b',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 6,
    alignItems: 'center',
    alignSelf: 'flex-start',
    minWidth: 180,
  },
  logoutButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});