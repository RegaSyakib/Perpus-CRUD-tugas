import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image as RNImage,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  const books = [
    { 
      title: "Nusantara", 
      author: "andika", 
      category: "Fiksi",
      cover: require("@/assets/images/Nusantara.jpg")
    },
    { 
      title: "Oasis Buku", 
      author: "Andrea Hirata", 
      category: "Novel",
      cover: require("@/assets/images/OasisBuku.jpg")
    },
    { 
      title: "Sejarah Dunia", 
      author: "Pramoedya", 
      category: "Sejarah",
      cover: require("@/assets/images/SejarahDunia.jpg")
    },
    { 
      title: "Ronggeng Paruk", 
      author: "Ahmad Tohari", 
      category: "Novel",
      cover: require("@/assets/images/RonggengParuk.jpg")
    },
    { 
      title: "Sejarah Cerita", 
      author: "Penulis", 
      category: "Sejarah",
      cover: require("@/assets/images/SejarahCerita.jpg")
    },
    { 
      title: "Sejarah Dunia Kuno", 
      author: "Sejarawan", 
      category: "Sejarah",
      cover: require("@/assets/images/SejarahDuniaKuno.jpg")
    },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#eaf1ff" }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <Text style={styles.welcome}>Selamat Datang, Bukuku 👋</Text>
        <Text style={styles.sub}>Temukan dan pinjam buku favoritmu</Text>

        {/* SEARCH */}
        <TextInput
          style={styles.search}
          placeholder="Cari judul buku, pengarang, atau kategori..."
          placeholderTextColor="#888"
        />

        {/* STATS */}
        <View style={styles.statsWrapper}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>18</Text>
            <Text style={styles.statLabel}>Total Buku</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statNumber}>10</Text>
            <Text style={styles.statLabel}>Kategori</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statNumber}>18</Text>
            <Text style={styles.statLabel}>Tersedia</Text>
          </View>
        </View>

        {/* BOOKS GRID */}
        <View style={styles.grid}>
          {books.map((book, index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}
              onPress={() =>
                router.push({
                  pathname: "/detail-buku",
                  params: {
                    title: book.title,
                    author: book.author,
                    category: book.category,
                  },
                })
              }
              activeOpacity={0.7}
            >
              <RNImage 
                source={book.cover} 
                style={styles.thumbnail}
                resizeMode="cover"
              />

              <Text style={styles.title}>{book.title}</Text>
              <Text style={styles.author}>{book.author}</Text>
              <Text style={styles.category}>{book.category}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>Perpustakaan Mobile</Text>
          <Text style={styles.footerText}>Aplikasi peminjaman buku TB</Text>
          <Text style={styles.footerCopy}>© 2025 All rights reserved</Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navButton} onPress={() => router.push("/")}>
          <Ionicons name="home" size={24} color="#2563EB" />
          <Text style={styles.navTextActive}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push("/kategori")}
        >
          <Ionicons name="book-outline" size={24} color="#666" />
          <Text style={styles.navText}>Kategori</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push("/profile")}
        >
          <Ionicons name="people-outline" size={24} color="#666" />
          <Text style={styles.navText}>Profil</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  welcome: { fontSize: 22, fontWeight: "600", marginTop: 60 },
  sub: { color: "#555", marginBottom: 20 },

  search: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },

  statsWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  stat: {
    width: "31%",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  statNumber: { fontSize: 22, fontWeight: "700" },
  statLabel: { fontSize: 12, color: "#555" },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "white",
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
  },
  thumbnail: {
    width: "100%",
    height: 140,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: "#f1f1f1",
  },

  title: { fontWeight: "700", fontSize: 16, marginBottom: 4 },
  author: { color: "#666", fontSize: 13, marginBottom: 6 },

  category: {
    backgroundColor: "#dce7ff",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
    fontWeight: "600",
    fontSize: 12,
    alignSelf: "flex-start",
  },

  footer: {
    marginTop: 25,
    padding: 20,
    backgroundColor: "#cddaff",
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  footerTitle: { fontSize: 18, fontWeight: "700" },
  footerText: { marginTop: 5, color: "#555" },
  footerCopy: { marginTop: 10, fontSize: 12 },

  bottomNav: {
    height: 60,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderColor: "#ddd",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 10,
  },
  navButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  navText: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  navTextActive: {
    fontSize: 12,
    color: "#2563EB",
    fontWeight: "600",
    marginTop: 4,
  },
});
