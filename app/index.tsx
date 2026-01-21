import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const [todo, setTodo] = useState("");
  const [list, setList] = useState<any[]>([]);

  useEffect(() => {
    AsyncStorage.getItem("todoData").then((data) => {
      if (data) {
        setList(JSON.parse(data));
      }
    });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("todoData", JSON.stringify(list));
  }, [list]);

  const tambahTodo = () => {
    if (todo.trim() === "") return;

    setList([
      {
        id: Date.now().toString(),
        text: todo,
        done: false,
      },
      ...list,
    ]);
    setTodo("");
  };

  const cekTodo = (id: string) => {
    const hasil = list.map((item) => {
      if (item.id === id) {
        item.done = !item.done;
      }
      return item;
    });
    setList(hasil);
  };

  const hapusTodo = (id: string) => {
    const hasil = list.filter((item) => item.id !== id);
    setList(hasil);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.judul}>Todo List</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Tulis todo..."
          placeholderTextColor="#555"
          value={todo}
          onChangeText={setTodo}
        />
        <TouchableOpacity style={styles.btn} onPress={tambahTodo}>
          <Text style={styles.btnText}>Tambah</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <TouchableOpacity onPress={() => cekTodo(item.id)}>
              <Text style={{ fontSize: 18 }}>
                {item.done ? "☑️" : "⬜"}
              </Text>
            </TouchableOpacity>

            <Text
              style={[
                styles.text,
                item.done && { textDecorationLine: "line-through", color: "gray" },
              ]}
            >
              {item.text}
            </Text>

            <TouchableOpacity onPress={() => hapusTodo(item.id)}>
              <Text style={{ color: "red" }}>Hapus</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: "white",
  },
  judul: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    color: "black",
  },
  row: {
    flexDirection: "row",
    marginBottom: 15,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#000",
    padding: 8,
    borderRadius: 5,
    color: "black",
    backgroundColor: "white",
  },
  btn: {
    backgroundColor: "black",
    padding: 10,
    marginLeft: 8,
    borderRadius: 5,
    justifyContent: "center",
  },
  btnText: {
    color: "white",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  text: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "black",
  },
});
