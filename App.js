import React, { useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

// Import das imagens locais
const pets = [
  { id: 1, name: "Cachorro Chupetão", age: "35 anos", breed: "Pastor Alemão", image: require("./assets/img/dog1.jpg"), style: { width: 180, height: 180 } },
  { id: 2, name: "DogNey", age: "30 anos", breed: "Vira Lata", image: require("./assets/img/dog2.jpg"), style: { width: 150, height: 200 } },
  { id: 3, name: "Fluffy Hair", age: "99 anos", breed: "Indefinido", image: require("./assets/img/dog3.png"), style: { width: 180, height: 180 } },
  { id: 4, name: "Cachorro de Programa", age: "10 anos", breed: "Caramelo Rico", image: require("./assets/img/dog4.jpg"), style: { width: 220, height: 220 } },
  { id: 5, name: "Cachorro do Grau", age: "22 anos", breed: "Caramelo Original", image: require("./assets/img/dog5.png"), style: { width: 200, height: 290 } },
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedPets, setLikedPets] = useState([]);

  const handleSwipe = (liked) => {
    if (liked) {
      setLikedPets((prev) => [...prev, pets[currentIndex].id]);
    }
    setCurrentIndex((prev) => (prev + 1) % pets.length);
  };

  const resetApp = () => {
    setCurrentIndex(0);
    setLikedPets([]);
  };

  const currentPet = pets[currentIndex];

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}> ❤️ Pet Tinder ❤️</Text>
      <Text style={styles.subtitle}>Encontre seu novo Amor !</Text>

      {/* Stats */}
      <View style={styles.statsBox}>
        <View style={styles.statsItem}>
          <Text style={styles.statsNumber}>{currentIndex + 1}</Text>
          <Text style={styles.statsLabel}>Pet atual</Text>
        </View>
        <View style={styles.statsItem}>
          <Text style={[styles.statsNumber, { color: "red" }]}>❤️ {likedPets.length}</Text>
          <Text style={styles.statsLabel}>Curtidas</Text>
        </View>
        <TouchableOpacity style={styles.resetButton} onPress={resetApp}>
          <Text style={{ color: "#555" }}> Reset</Text>
        </TouchableOpacity>
      </View>

      {/* Pet Card */}
      <View style={styles.card}>
        <Image 
          source={currentPet.image} 
          style={[styles.petImage, currentPet.style]} 
          resizeMode="cover" 
        />
        <Text style={styles.petName}>{currentPet.name}</Text>
        <Text style={styles.petInfo}>
          {currentPet.age} • {currentPet.breed}
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={[styles.actionButton, { backgroundColor: "#ff4444" }]} onPress={() => handleSwipe(false)}>
          <Text style={styles.actionText}>✕</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, { backgroundColor: "#44cc44" }]} onPress={() => handleSwipe(true)}>
          <Text style={styles.actionText}>❤️</Text>
        </TouchableOpacity>
      </View>

      {/* Instructions */}
      <Text style={styles.instructions}>App feito só por diversão:)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#ffdadaff", padding: 16 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 4, color: "#333" },
  subtitle: { fontSize: 14, color: "#777", marginBottom: 20 },
  statsBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "90%",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 3,
  },
  statsItem: { alignItems: "center" },
  statsNumber: { fontSize: 18, fontWeight: "bold", color: "#000000ff" },
  statsLabel: { fontSize: 12, color: "#777" },
  resetButton: { padding: 6, borderRadius: 6, backgroundColor: "#eee" },
  card: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 20,
    alignItems: "center",
    padding: 16,
    elevation: 4,
    marginBottom: 20,
  },
  petImage: { width: 220, height: 220, borderRadius: 16, marginBottom: 12 }, // padrão
  petName: { fontSize: 22, fontWeight: "bold", marginBottom: 4 },
  petInfo: { fontSize: 14, color: "#666" },
  actions: { flexDirection: "row", justifyContent: "center", gap: 20, marginBottom: 20 },
  actionButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },
  actionText: { fontSize: 24, color: "#fff", fontWeight: "bold" },
  instructions: { fontSize: 12, color: "#777" },
});
