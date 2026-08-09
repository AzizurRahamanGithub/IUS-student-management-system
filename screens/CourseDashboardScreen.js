import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
} from 'react-native';

const COURSES = {
  CSE: {
    name: 'Computer Science and Engineering (CSE)',
    description:
      'Learn programming, algorithms, software development, and modern computing technologies to build innovative digital solutions.',
    box1: '#7A1F3D',
    box2: '#1F4E79',
  },
  EEE: {
    name: 'Electrical and Electronic Engineering (EEE)',
    description:
      'Study electrical systems, electronics, circuits, and power engineering to design and improve modern technologies.',
    box1: '#1F4E79',
    box2: '#C47B2D',
  },
  BBA: {
    name: 'Bachelor of Business Administration (BBA)',
    description:
      'Develop skills in management, marketing, finance, and entrepreneurship for a successful career in business.',
    box1: '#2E7D32',
    box2: '#7A1F3D',
  },
};

export default function CourseDashboardScreen() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [infoMessage, setInfoMessage] = useState('');

  const openCourse = (courseKey) => {
    setSelectedCourse(courseKey);
    setInfoMessage('');
  };

  const closeModal = () => {
    setSelectedCourse(null);
    setInfoMessage('');
  };

  const course = selectedCourse ? COURSES[selectedCourse] : null;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Course Dashboard</Text>
        <Text style={styles.subtitle}>Select a course to view details</Text>

        {Object.keys(COURSES).map((key) => (
          <TouchableOpacity
            key={key}
            style={styles.courseButton}
            onPress={() => openCourse(key)}
          >
            <Text style={styles.courseButtonText}>{key}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal
        visible={selectedCourse !== null}
        animationType="slide"
        transparent
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {course ? (
              <>
                <Text style={styles.courseName}>{course.name}</Text>

                <View style={styles.boxesRow}>
                  <View
                    style={[styles.colorBox, { backgroundColor: course.box1 }]}
                  />
                  <View
                    style={[styles.colorBox, { backgroundColor: course.box2 }]}
                  />
                </View>

                <Text style={styles.description}>{course.description}</Text>

                <Pressable
                  style={({ pressed }) => [
                    styles.moreInfoButton,
                    pressed && styles.moreInfoPressed,
                  ]}
                  onPress={() => setInfoMessage('Course information loaded')}
                >
                  <Text style={styles.moreInfoText}>More Info</Text>
                </Pressable>

                {infoMessage ? (
                  <Text style={styles.infoMessage}>{infoMessage}</Text>
                ) : null}

                <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </>
            ) : null}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#7A1F3D',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 32,
  },
  courseButton: {
    backgroundColor: '#7A1F3D',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  courseButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
  },
  courseName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222222',
    textAlign: 'center',
    marginBottom: 20,
  },
  boxesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  colorBox: {
    width: '47%',
    height: 80,
    borderRadius: 8,
  },
  description: {
    fontSize: 14,
    color: '#444444',
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 20,
  },
  moreInfoButton: {
    borderWidth: 1.5,
    borderColor: '#7A1F3D',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  moreInfoPressed: {
    backgroundColor: '#F8EBEF',
  },
  moreInfoText: {
    color: '#7A1F3D',
    fontSize: 15,
    fontWeight: '600',
  },
  infoMessage: {
    color: '#2E7D32',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 12,
    fontWeight: '500',
  },
  closeButton: {
    backgroundColor: '#333333',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
