import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home() {
  const [name, setName] = useState("");
  const [crew, setCrew] = useState("");
  const [role, setRole] = useState("");
  const [bounty, setBounty] = useState("");
  const [devilFruit, setDevilFruit] = useState("");
  const [characters, setCharacters] = useState<any[]>([]);

  useEffect(() => {
    loadCharacters();
  }, [characters]);

  async function loadCharacters() {
    const data = await AsyncStorage.getItem("onepiece");
    if (data) {
      setCharacters(JSON.parse(data));
    }
  }

  async function addCharacter() {
    const character = {
      name,
      crew,
      role,
      bounty,
      devilFruit,
    };

    const newList = [...characters, character];
    await AsyncStorage.setItem("onepiece", JSON.stringify(newList));
    setCharacters(newList);

    setName("");
    setCrew("");
    setRole("");
    setBounty("");
    setDevilFruit("");
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>One Piece Characters ☠️</Text>

      <View style={styles.cardForm}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>ชื่อตัวละคร</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="เช่น Monkey D. Luffy"
            placeholderTextColor="#9AA6B2"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>กลุ่มโจรสลัด</Text>
          <TextInput
            style={styles.input}
            value={crew}
            onChangeText={setCrew}
            placeholder="เช่น Straw Hat Pirates"
            placeholderTextColor="#9AA6B2"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>ตำแหน่ง</Text>
          <TextInput
            style={styles.input}
            value={role}
            onChangeText={setRole}
            placeholder="เช่น กัปตัน"
            placeholderTextColor="#9AA6B2"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>ค่าหัว (Bounty)</Text>
          <TextInput
            style={styles.input}
            value={bounty}
            onChangeText={setBounty}
            placeholder="เช่น 3,000,000,000"
            keyboardType="numeric"
            placeholderTextColor="#9AA6B2"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>ผลปีศาจ</Text>
          <TextInput
            style={styles.input}
            value={devilFruit}
            onChangeText={setDevilFruit}
            placeholder="เช่น Gomu Gomu no Mi"
            placeholderTextColor="#9AA6B2"
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={addCharacter}>
          <Text style={styles.saveButtonText}>บันทึกตัวละคร</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FB",
    padding: 20,
  },

  header: {
    fontSize: 32,
    fontWeight: "900",
    color: "#1E3A8A",
    marginBottom: 20,
    letterSpacing: 1,
  },

  cardForm: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 22,
    shadowColor: "#1E3A8A",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },

  inputGroup: {
    marginBottom: 16,
  },

  label: {
    fontSize: 13,
    fontWeight: "800",
    color: "#2563EB",
    marginBottom: 6,
    letterSpacing: 0.6,
  },

  input: {
    backgroundColor: "#EFF6FF",
    borderWidth: 1.2,
    borderColor: "#BFDBFE",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#1E293B",
  },

  saveButton: {
    marginTop: 22,
    backgroundColor: "#2563EB",
    paddingVertical: 18,
    borderRadius: 999,
    alignItems: "center",
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 6,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: 1,
  },
});
