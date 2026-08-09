import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';

export default function StudentRegistrationScreen() {
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errors, setErrors] = useState({
    studentName: '',
    studentId: '',
    email: '',
    password: '',
  });

  const updateField = (setter) => (value) => {
    setter(value);
    if (successMessage) {
      setSuccessMessage('');
    }
  };

  const handleRegister = () => {
    const nameError = studentName.trim() === '' ? 'Student Name is required' : '';
    const idError = studentId.trim() === '' ? 'Student ID is required' : '';
    const emailError = email.trim() === '' ? 'Email is required' : '';
    const passwordError = password.trim() === '' ? 'Password is required' : '';

    const newErrors = {
      studentName: nameError,
      studentId: idError,
      email: emailError,
      password: passwordError,
    };

    setErrors(newErrors);
    setSuccessMessage('');

    const isValid =
      nameError === '' &&
      idError === '' &&
      emailError === '' &&
      passwordError === '';

    if (!isValid) {
      return;
    }

    // Requirement 7: on successful validation
    console.log('Registration Successful');

    // Clear all input fields
    setStudentName('');
    setStudentId('');
    setEmail('');
    setPassword('');

    // Remove all error messages
    setErrors({
      studentName: '',
      studentId: '',
      email: '',
      password: '',
    });

    // Show success on screen + notification
    setSuccessMessage('Registration Successful');
    Alert.alert('Success', 'Registration Successful');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Requirement 1: University logo at the top */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/ius-logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>Student Registration</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Student Name</Text>
          <TextInput
            style={[styles.input, errors.studentName ? styles.inputError : null]}
            value={studentName}
            onChangeText={updateField(setStudentName)}
            placeholder="Enter student name"
            placeholderTextColor="#999"
          />
          {errors.studentName !== '' && (
            <Text style={styles.errorText}>{errors.studentName}</Text>
          )}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Student ID</Text>
          <TextInput
            style={[styles.input, errors.studentId ? styles.inputError : null]}
            value={studentId}
            onChangeText={updateField(setStudentId)}
            placeholder="Enter student ID"
            placeholderTextColor="#999"
          />
          {errors.studentId !== '' && (
            <Text style={styles.errorText}>{errors.studentId}</Text>
          )}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[styles.input, errors.email ? styles.inputError : null]}
            value={email}
            onChangeText={updateField(setEmail)}
            placeholder="Enter email"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {errors.email !== '' && (
            <Text style={styles.errorText}>{errors.email}</Text>
          )}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={[styles.input, errors.password ? styles.inputError : null]}
            value={password}
            onChangeText={updateField(setPassword)}
            placeholder="Enter password"
            placeholderTextColor="#999"
            secureTextEntry
          />
          {errors.password !== '' && (
            <Text style={styles.errorText}>{errors.password}</Text>
          )}
        </View>

        {successMessage !== '' && (
          <Text style={styles.successText}>{successMessage}</Text>
        )}

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  logoContainer: {
    backgroundColor: '#000000',
    paddingVertical: 20,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: '90%',
    height: 80,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#7A1F3D',
    textAlign: 'center',
    marginTop: 24,
    marginBottom: 28,
    paddingHorizontal: 24,
  },
  field: {
    marginBottom: 16,
    paddingHorizontal: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#222222',
    backgroundColor: '#FAFAFA',
  },
  inputError: {
    borderColor: '#D32F2F',
  },
  errorText: {
    color: '#D32F2F',
    fontSize: 12,
    marginTop: 4,
  },
  successText: {
    color: '#2E7D32',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 12,
    marginHorizontal: 24,
  },
  button: {
    backgroundColor: '#7A1F3D',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
    marginHorizontal: 24,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
