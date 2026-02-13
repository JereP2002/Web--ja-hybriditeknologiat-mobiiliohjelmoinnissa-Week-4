import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useState } from 'react';
import Row from './Row';
import useTodos from './hooks/useTodos';

export default function App() {
  const { todos, addTodo, toggleTodo, removeTodo } = useTodos();
  const [inputText, setInputText] = useState<string>("");

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Todo list</Text>
      <StatusBar style="auto" />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="New task..."
        />
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            addTodo(inputText); 
            setInputText("");   
          }}
        >
          <Text style={{ color: 'white' }}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        style={{ width: "100%" }}
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Row
            item={item}
            toggleTodo={() => toggleTodo(item.id)} 
            deleteTodo={() => removeTodo(item.id)}
          />
        )}
      />

    </View>
  );
}

const styles: { [key: string]: any } = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: "row",
    marginBottom: 15,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 6,
    marginLeft: 10,
  },
}); 
