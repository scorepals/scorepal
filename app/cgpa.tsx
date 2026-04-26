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

type Course = {
  id: string;
  name: string;
  unit: number;
  grade: string;
};

const gradePoints: Record<string, number> = {
  A: 5,
  B: 4,
  C: 3,
  D: 2,
  E: 1,
  F: 0,
};

export default function GpaScreen() {
  const [courseName, setCourseName] = useState("");
  const [unit, setUnit] = useState("");
  const [grade, setGrade] = useState("A");
  const [courses, setCourses] = useState<Course[]>([]);
  const [gpa, setGpa] = useState<number | null>(null);

  const addCourse = () => {
    if (!courseName || !unit) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    const newCourse: Course = {
      id: Date.now().toString(),
      name: courseName,
      unit: parseInt(unit),
      grade,
    };

    setCourses([...courses, newCourse]);
    setCourseName("");
    setUnit("");
  };

  const deleteCourse = (id: string) => {
    setCourses(courses.filter((item) => item.id !== id));
  };

  const calculateGPA = () => {
    if (courses.length === 0) {
      Alert.alert("No courses", "Add courses first");
      return;
    }

    let totalPoints = 0;
    let totalUnits = 0;

    courses.forEach((course) => {
      const point = gradePoints[course.grade];
      totalPoints += point * course.unit;
      totalUnits += course.unit;
    });

    const result = totalPoints / totalUnits;
    setGpa(parseFloat(result.toFixed(2)));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CGPA Calculator</Text>

      {/* INPUT SECTION */}
      <TextInput
        placeholder="Course Name"
        value={courseName}
        onChangeText={setCourseName}
        style={styles.input}
      />

      <TextInput
        placeholder="Unit"
        value={unit}
        onChangeText={setUnit}
        keyboardType="numeric"
        style={styles.input}
      />

      {/* GRADE SELECT */}
      <View style={styles.gradeRow}>
        {Object.keys(gradePoints).map((g) => (
          <TouchableOpacity
            key={g}
            onPress={() => setGrade(g)}
            style={[
              styles.gradeBtn,
              grade === g && styles.gradeSelected,
            ]}
          >
            <Text style={styles.gradeText}>{g}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ADD BUTTON */}
      <TouchableOpacity style={styles.addBtn} onPress={addCourse}>
        <Text style={styles.addText}>Add Course</Text>
      </TouchableOpacity>

      {/* COURSE LIST */}
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.courseItem}>
            <Text style={styles.courseText}>
              {item.name} | {item.unit} units | {item.grade}
            </Text>

            <TouchableOpacity onPress={() => deleteCourse(item.id)}>
              <Text style={styles.delete}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* GPA RESULT */}
      <TouchableOpacity style={styles.calcBtn} onPress={calculateGPA}>
        <Text style={styles.calcText}>Calculate GPA</Text>
      </TouchableOpacity>

      {gpa !== null && (
        <Text style={styles.result}>Your GPA: {gpa}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f6fa",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  gradeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 10,
  },
  gradeBtn: {
    padding: 10,
    backgroundColor: "#ddd",
    margin: 4,
    borderRadius: 6,
  },
  gradeSelected: {
    backgroundColor: "#4CAF50",
  },
  gradeText: {
    color: "#000",
    fontWeight: "bold",
  },
  addBtn: {
    backgroundColor: "#3498db",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  addText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  courseItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: "#fff",
    marginVertical: 5,
    borderRadius: 6,
  },
  courseText: {
    fontSize: 14,
  },
  delete: {
    color: "red",
    fontWeight: "bold",
  },
  calcBtn: {
    backgroundColor: "#2ecc71",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  calcText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  result: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
    textAlign: "center",
  },
});
