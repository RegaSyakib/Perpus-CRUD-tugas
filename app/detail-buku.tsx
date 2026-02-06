import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Image as RNImage,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function DetailBukuScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Mapping gambar berdasarkan judul buku
  const bookCovers: { [key: string]: any } = {
    "Nusantara": require("@/assets/images/Nusantara.jpg"),
    "Oasis Buku": require("@/assets/images/OasisBuku.jpg"),
    "Sejarah Dunia": require("@/assets/images/SejarahDunia.jpg"),
    "Ronggeng Paruk": require("@/assets/images/RonggengParuk.jpg"),
    "Sejarah Cerita": require("@/assets/images/SejarahCerita.jpg"),
    "Sejarah Dunia Kuno": require("@/assets/images/SejarahDuniaKuno.jpg"),
  };

  // Data buku dari parameter atau default
  const book = {
    id: params.id || "1",
    title: params.title || "Nusantara",
    author: params.author || "andika",
    category: params.category || "Fiksi",
    publisher: "Bentang Pustaka",
    year: "2023",
    pages: "320",
    isbn: "978-602-291-234-5",
    description:
      "Sebuah novel yang mengisahkan perjalanan hidup seorang pemuda yang mencari jati diri di tengah hiruk pikuk kehidupan modern. Dengan gaya bahasa yang puitis dan penuh makna, buku ini mengajak pembaca untuk merenungkan arti kehidupan yang sesungguhnya.",
    location: "Rak A - Lantai 2",
  };

  // Ambil cover berdasarkan judul
  const bookCover = bookCovers[book.title as string] || null;

  const handlePinjam = () => {
    alert(`Buku "${book.title}" berhasil dipinjam!`);
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push("/kategori");
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.push("/kategori");
            }
          }}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color="#1f2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Buku</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* BOOK COVER */}
        <View style={styles.coverContainer}>
          {bookCover ? (
            <RNImage 
              source={bookCover} 
              style={styles.cover}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.cover}>
              <Text style={styles.coverIcon}>📖</Text>
            </View>
          )}
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>Tersedia</Text>
          </View>
        </View>

        {/* BOOK INFO */}
        <View style={styles.infoContainer}>
          <Text style={styles.category}>{book.category}</Text>
          <Text style={styles.title}>{book.title}</Text>
          <Text style={styles.author}>oleh {book.author}</Text>

          {/* DETAILS GRID */}
          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Ionicons name="business-outline" size={20} color="#6b7280" />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Penerbit</Text>
                <Text style={styles.detailValue}>{book.publisher}</Text>
              </View>
            </View>

            <View style={styles.detailItem}>
              <Ionicons name="calendar-outline" size={20} color="#6b7280" />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Tahun Terbit</Text>
                <Text style={styles.detailValue}>{book.year}</Text>
              </View>
            </View>

            <View style={styles.detailItem}>
              <Ionicons name="document-text-outline" size={20} color="#6b7280" />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Jumlah Halaman</Text>
                <Text style={styles.detailValue}>{book.pages} halaman</Text>
              </View>
            </View>

            <View style={styles.detailItem}>
              <Ionicons name="barcode-outline" size={20} color="#6b7280" />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>ISBN</Text>
                <Text style={styles.detailValue}>{book.isbn}</Text>
              </View>
            </View>

            <View style={styles.detailItem}>
              <Ionicons name="location-outline" size={20} color="#6b7280" />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Lokasi</Text>
                <Text style={styles.detailValue}>{book.location}</Text>
              </View>
            </View>
          </View>

          {/* DESCRIPTION */}
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionTitle}>Deskripsi</Text>
            <Text style={styles.descriptionText}>{book.description}</Text>
          </View>

          {/* ACTION BUTTONS */}
          <View style={styles.actionContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handlePinjam}
              activeOpacity={0.8}
            >
              <Ionicons name="bookmark-outline" size={20} color="#fff" />
              <Text style={styles.primaryButtonText}>Pinjam Buku</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => {
                if (router.canGoBack()) {
                  router.back();
                } else {
                  router.push("/kategori");
                }
              }}
              activeOpacity={0.8}
            >
              <Text style={styles.secondaryButtonText}>Kembali</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },

  // HEADER
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
  },

  scrollView: {
    flex: 1,
  },

  // COVER
  coverContainer: {
    alignItems: "center",
    paddingVertical: 30,
    backgroundColor: "#fff",
  },
  cover: {
    width: 200,
    height: 280,
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  coverIcon: {
    fontSize: 80,
    opacity: 0.3,
    textAlign: "center",
    lineHeight: 280,
  },
  statusBadge: {
    marginTop: 15,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#dcfce7",
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#16a34a",
  },

  // INFO
  infoContainer: {
    padding: 20,
  },
  category: {
    fontSize: 12,
    color: "#6b7280",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1f2937",
    marginBottom: 8,
  },
  author: {
    fontSize: 16,
    color: "#6b7280",
    marginBottom: 24,
  },

  // DETAILS
  detailsGrid: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  detailTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: "#9ca3af",
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 14,
    color: "#1f2937",
    fontWeight: "500",
  },

  // DESCRIPTION
  descriptionContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 14,
    color: "#4b5563",
    lineHeight: 22,
  },

  // ACTIONS
  actionContainer: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: "#2563eb",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#6b7280",
    fontSize: 16,
    fontWeight: "600",
  },
});
