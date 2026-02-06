import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Image as RNImage,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LibraryScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [cart, setCart] = useState<any[]>([]);
  const [showCart, setShowCart] = useState(false);

  const categories = ["Semua", "Novel", "Fiksi", "Sejarah"];

  const books = [
    {
      id: 1,
      title: "Nusantara",
      author: "Andika",
      category: "Fiksi",
      cover: require("../assets/images/Nusantara.jpg"),
    },
    {
      id: 2,
      title: "Oasis Buku",
      author: "Andrea Hirata",
      category: "Novel",
      cover: require("../assets/images/OasisBuku.jpg"),
    },
    {
      id: 3,
      title: "Ronggeng Dukuh Paruk",
      author: "Ahmad Tohari",
      category: "Novel",
      cover: require("../assets/images/RonggengParuk.jpg"),
    },
    {
      id: 4,
      title: "Sejarah Dunia",
      author: "Anonim",
      category: "Sejarah",
      cover: require("../assets/images/SejarahDunia.jpg"),
    },
    {
      id: 5,
      title: "Sejarah Dunia Kuno",
      author: "Sejarawan Dunia",
      category: "Sejarah",
      cover: require("../assets/images/SejarahDuniaKuno.jpg"),
    },
    {
      id: 6,
      title: "Sejarah Kelam Inggris",
      author: "Sejarawan Eropa",
      category: "Sejarah",
      cover: require("../assets/images/SejarahKelamInggris.jpg"),
    },
    {
      id: 7,
      title: "Cerita Sejarah",
      author: "Tim Edukasi",
      category: "Sejarah",
      cover: require("../assets/images/SejarahCerita.jpg"),
    },
  ];

  const addToCart = (book: any) => {
    const exist = cart.find((item) => item.id === book.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === book.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...book, qty: 1 }]);
    }
  };

  const updateQty = (id: number, type: "plus" | "minus") => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              qty:
                type === "plus"
                  ? item.qty + 1
                  : Math.max(1, item.qty - 1),
            }
          : item
      )
    );
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const filteredBooks = books.filter((book) => {
    const matchCategory =
      selectedCategory === "Semua" || book.category === selectedCategory;
    const matchSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        {showCart ? (
          <TouchableOpacity onPress={() => setShowCart(false)}>
            <Ionicons name="arrow-back" size={24} />
          </TouchableOpacity>
        ) : (
          <Text style={styles.headerTitle}>Koleksi Buku 📚</Text>
        )}

        <TouchableOpacity onPress={() => setShowCart(true)}>
          <Ionicons name="cart" size={24} color="#2563eb" />
          {cart.length > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cart.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {showCart ? (
        <ScrollView style={{ padding: 16 }}>
          {cart.length > 0 && (
            <TouchableOpacity style={styles.clearBtn} onPress={clearCart}>
              <Text style={{ color: "#fff" }}>Kosongkan Keranjang</Text>
            </TouchableOpacity>
          )}

          {cart.length === 0 ? (
            <Text style={{ textAlign: "center", marginTop: 40 }}>
              Keranjang kosong 🛒
            </Text>
          ) : (
            cart.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <RNImage source={item.cover} style={styles.cartCover} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: "600" }}>{item.title}</Text>
                  <Text style={{ fontSize: 12, color: "#6b7280" }}>
                    {item.author}
                  </Text>

                  <View style={styles.qtyRow}>
                    <TouchableOpacity
                      onPress={() => updateQty(item.id, "minus")}
                    >
                      <Ionicons
                        name="remove-circle-outline"
                        size={22}
                      />
                    </TouchableOpacity>

                    <Text style={{ marginHorizontal: 8 }}>
                      {item.qty}
                    </Text>

                    <TouchableOpacity
                      onPress={() => updateQty(item.id, "plus")}
                    >
                      <Ionicons
                        name="add-circle-outline"
                        size={22}
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() => removeFromCart(item.id)}
                >
                  <Ionicons name="trash" size={22} color="red" />
                </TouchableOpacity>
              </View>
            ))
          )}
        </ScrollView>
      ) : (
        <>
          {/* SEARCH */}
          <View style={styles.searchContainer}>
            <TextInput
              placeholder="Cari buku..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* CATEGORY (FIX DI SINI) */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryContainer}
          >
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.catButton,
                  selectedCategory === cat &&
                    styles.catButtonActive,
                ]}
                onPress={() => setSelectedCategory(cat)}
                activeOpacity={0.8}
              >
                <Text
                  style={{
                    color:
                      selectedCategory === cat
                        ? "#fff"
                        : "#000",
                  }}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* BOOK LIST */}
          <ScrollView contentContainerStyle={styles.grid}>
            {filteredBooks.map((book) => (
              <View key={book.id} style={styles.card}>
                <RNImage
                  source={book.cover}
                  style={styles.cardCover}
                />
                <Text style={styles.cardTitle}>{book.title}</Text>
                <Text style={styles.cardAuthor}>{book.author}</Text>
                <TouchableOpacity
                  style={styles.addCartBtn}
                  onPress={() => addToCart(book)}
                >
                  <Text style={{ color: "#fff" }}>
                    Tambah Keranjang
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },

  headerTitle: { fontSize: 18, fontWeight: "600" },

  cartBadge: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: "red",
    borderRadius: 10,
    paddingHorizontal: 5,
  },

  cartBadgeText: { color: "#fff", fontSize: 10 },

  searchContainer: {
    margin: 16,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },

  categoryContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: "center",
  },

  catButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: 10,
    backgroundColor: "#e5e7eb",
    borderRadius: 20,
  },

  catButtonActive: { backgroundColor: "#2563eb" },

  grid: {
    padding: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 16,
  },

  cardCover: { width: "100%", height: 160, borderRadius: 6 },

  cardTitle: { fontWeight: "600", marginTop: 6 },

  cardAuthor: { fontSize: 12, color: "#6b7280" },

  addCartBtn: {
    marginTop: 8,
    backgroundColor: "#2563eb",
    padding: 6,
    borderRadius: 6,
    alignItems: "center",
  },

  cartItem: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: "center",
  },

  cartCover: { width: 50, height: 70, marginRight: 12 },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  clearBtn: {
    backgroundColor: "red",
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
    alignItems: "center",
  },
});
