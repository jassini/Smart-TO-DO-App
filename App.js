import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";

export default function App() {
  const [task, setTask] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [date, setDate] = useState("");
  const [tasks, setTasks] = useState([]);
  const [deletedTask, setDeletedTask] = useState(null);

  const addTask = () => {
    if (task.trim() === "") {
      Alert.alert("Error", "Shkruaj task-un");
      return;
      //Komenti i shtuar
    }

    const newTask = {
      id: Date.now().toString(),
      title: task,
      assignedTo,
      date,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
    setAssignedTo("");
    setDate("");
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    const taskToDelete = tasks.find((t) => t.id === id);
    setDeletedTask(taskToDelete);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const undoDelete = () => {
    if (deletedTask) {
      setTasks([...tasks, deletedTask]);
      setDeletedTask(null);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <TouchableOpacity onPress={() => toggleComplete(item.id)}>
        <Text style={item.completed ? styles.completed : styles.title}>
          ☐ {item.title}
        </Text>
      </TouchableOpacity>

      <Text>👤 {item.assignedTo}</Text>
      <Text>📅 {item.date}</Text>

      <TouchableOpacity onPress={() => deleteTask(item.id)}>
        <Text style={styles.delete}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Smart To-Do</Text>

      <TextInput
        placeholder="Task..."
        value={task}
        onChangeText={setTask}
        style={styles.input}
      />

      <TextInput
        placeholder="Assigned to..."
        value={assignedTo}
        onChangeText={setAssignedTo}
        style={styles.input}
      />

      <TextInput
        placeholder="Date (e.g. 2026-04-30)"
        value={date}
        onChangeText={setDate}
        style={styles.input}
      />

      <TouchableOpacity style={styles.addBtn} onPress={addTask}>
        <Text style={styles.addText}>+ Add Task</Text>
      </TouchableOpacity>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

      {deletedTask && (
        <View style={styles.snackbar}>
          <Text style={{ color: "#fff" }}>Task deleted</Text>
          <TouchableOpacity onPress={undoDelete}>
            <Text style={{ color: "yellow" }}>UNDO</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 5,
    borderRadius: 8,
  },
  addBtn: {
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 10,
  },
  addText: {
    color: "#fff",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 10,
    marginVertical: 5,
  },
  title: {
    fontSize: 18,
  },
  completed: {
    fontSize: 18,
    textDecorationLine: "line-through",
    color: "gray",
  },
  delete: {
    color: "red",
    marginTop: 5,
  },
  snackbar: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "#333",
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    borderRadius: 10,
  },
});