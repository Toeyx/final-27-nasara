import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Character = {
  name: string;
  role: string;
  bounty: string;
  devilFruit: string;
};

export default function ListScreen() {
  const [characters, setCharacters] = useState<Character[]>([]);

  useEffect(() => {
    loadCharacters();
  }, [characters]);

  async function loadCharacters() {
    const data = await AsyncStorage.getItem("onepiece");
    if (data) {
      setCharacters(JSON.parse(data));
    }
  }

  async function removeCharacter(index: number) {
    const newList = characters.filter((_, i) => i !== index);
    setCharacters(newList);
    await AsyncStorage.setItem("onepiece", JSON.stringify(newList));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>รายชื่อตัวละคร One Piece ☠️</Text>

      <FlatList
        data={characters}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.bounty}>{item.bounty}</Text>
            </View>

            <Text style={styles.role}>{item.role}</Text>
            <Text style={styles.devilFruit}>{item.devilFruit}</Text>

            <TouchableOpacity onPress={() => removeCharacter(index)}>
              <Text style={styles.deleteText}>ลบตัวละคร</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>ยังไม่มีตัวละคร 🏴‍☠️</Text>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F5F7FB",
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: "900",
    color: "#1E3A8A",
    marginBottom: 18,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 22,
    marginBottom: 16,
    shadowColor: "#1E40AF",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 6,
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontSize: 18,
    fontWeight: "900",
    color: "#2563EB",
  },

  bounty: {
    fontSize: 14,
    fontWeight: "800",
    color: "#64748B",
  },

  role: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
    marginTop: 8,
  },

  devilFruit: {
    color: "#475569",
    marginTop: 6,
    lineHeight: 20,
  },

  deleteText: {
    color: "#EF4444",
    marginTop: 14,
    fontWeight: "800",
    textAlign: "right",
  },

  empty: {
    textAlign: "center",
    color: "#94A3B8",
    marginTop: 60,
    fontSize: 16,
  },
});
