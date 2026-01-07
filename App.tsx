import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  Clipboard,
} from 'react-native';

interface PasswordOptions {
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  specialChars: boolean;
}

const App: React.FC = () => {
  const [password, setPassword] = useState<string>('');
  const [length, setLength] = useState<number>(12);
  const [copied, setCopied] = useState<boolean>(false);
  const [options, setOptions] = useState<PasswordOptions>({
    uppercase: true,
    lowercase: true,
    numbers: true,
    specialChars: false,
  });

  const charSets = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    specialChars: '!@#$%^&*()_+-=[]{}|;:,.<>?',
  };

  const generatePassword = (): void => {
    let availableChars = '';
    let generatedPassword = '';

    if (options.uppercase) availableChars += charSets.uppercase;
    if (options.lowercase) availableChars += charSets.lowercase;
    if (options.numbers) availableChars += charSets.numbers;
    if (options.specialChars) availableChars += charSets.specialChars;

    if (availableChars.length === 0) {
      Alert.alert('Error', 'Please select at least one character type');
      return;
    }

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * availableChars.length);
      generatedPassword += availableChars[randomIndex];
    }

    setPassword(generatedPassword);
    setCopied(false);
  };

  const handleOptionChange = (option: keyof PasswordOptions): void => {
    setOptions(prev => ({
      ...prev,
      [option]: !prev[option],
    }));
  };

  const copyToClipboard = (): void => {
    if (password) {
      Clipboard.setString(password);
      setCopied(true);
      Alert.alert('Success', 'Password copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getPasswordStrength = (): { text: string; color: string } => {
    if (!password) return { text: '', color: '' };
    
    let strength = 0;
    if (options.uppercase) strength++;
    if (options.lowercase) strength++;
    if (options.numbers) strength++;
    if (options.specialChars) strength++;
    
    if (length >= 16 && strength >= 3) return { text: 'Very Strong', color: '#10b981' };
    if (length >= 12 && strength >= 3) return { text: 'Strong', color: '#22c55e' };
    if (length >= 8 && strength >= 2) return { text: 'Medium', color: '#eab308' };
    return { text: 'Weak', color: '#ef4444' };
  };

  const strength = getPasswordStrength();

  const CheckBox = ({ 
    checked, 
    onPress, 
    label 
  }: { 
    checked: boolean; 
    onPress: () => void; 
    label: string 
  }) => (
    <TouchableOpacity style={styles.checkboxContainer} onPress={onPress}>
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <Text style={styles.checkboxLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Password Generator</Text>
        <Text style={styles.subtitle}>
          Create secure passwords with custom options
        </Text>

        {/* Password Display */}
        <View style={styles.passwordContainer}>
          <View style={styles.passwordBox}>
            {password ? (
              <Text style={styles.passwordText}>{password}</Text>
            ) : (
              <Text style={styles.placeholderText}>
                Generated password will appear here
              </Text>
            )}
          </View>
          {password && (
            <TouchableOpacity
              style={styles.copyButton}
              onPress={copyToClipboard}
            >
              <Text style={styles.copyButtonText}>
                {copied ? '✓ Copied' : 'Copy'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {strength.text && (
          <View style={styles.strengthContainer}>
            <Text style={styles.strengthLabel}>Strength: </Text>
            <Text style={[styles.strengthText, { color: strength.color }]}>
              {strength.text}
            </Text>
          </View>
        )}

        {/* Password Length */}
        <View style={styles.lengthContainer}>
          <Text style={styles.lengthLabel}>Password Length</Text>
          <Text style={styles.lengthValue}>{length}</Text>
        </View>

        <View style={styles.sliderContainer}>
          <TouchableOpacity
            style={styles.sliderButton}
            onPress={() => setLength(Math.max(4, length - 1))}
          >
            <Text style={styles.sliderButtonText}>-</Text>
          </TouchableOpacity>
          
          <View style={styles.sliderTrack}>
            <Text style={styles.sliderText}>{length}</Text>
          </View>
          
          <TouchableOpacity
            style={styles.sliderButton}
            onPress={() => setLength(Math.min(32, length + 1))}
          >
            <Text style={styles.sliderButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.lengthInputContainer}>
          <Text style={styles.inputLabel}>Or enter length: </Text>
          <TextInput
            style={styles.lengthInput}
            value={length.toString()}
            onChangeText={(text) => {
              const num = parseInt(text) || 4;
              setLength(Math.min(32, Math.max(4, num)));
            }}
            keyboardType="numeric"
            maxLength={2}
          />
        </View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          <CheckBox
            checked={options.uppercase}
            onPress={() => handleOptionChange('uppercase')}
            label="Include Uppercase Letters (A-Z)"
          />
          
          <CheckBox
            checked={options.lowercase}
            onPress={() => handleOptionChange('lowercase')}
            label="Include Lowercase Letters (a-z)"
          />
          
          <CheckBox
            checked={options.numbers}
            onPress={() => handleOptionChange('numbers')}
            label="Include Numbers (0-9)"
          />
          
          <CheckBox
            checked={options.specialChars}
            onPress={() => handleOptionChange('specialChars')}
            label="Include Special Characters (!@#$%...)"
          />
        </View>

        {/* Generate Button */}
        <TouchableOpacity
          style={styles.generateButton}
          onPress={generatePassword}
        >
          <Text style={styles.generateButtonText}>🔄 Generate Password</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4ff',
  },
  content: {
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  passwordContainer: {
    marginBottom: 16,
  },
  passwordBox: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    minHeight: 80,
    justifyContent: 'center',
  },
  passwordText: {
    fontSize: 16,
    fontFamily: 'monospace',
    color: '#1f2937',
  },
  placeholderText: {
    fontSize: 14,
    color: '#9ca3af',
    fontStyle: 'italic',
  },
  copyButton: {
    backgroundColor: '#4f46e5',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center',
  },
  copyButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
  strengthContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 16,
  },
  strengthLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  strengthText: {
    fontSize: 14,
    fontWeight: '600',
  },
  lengthContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  lengthLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  lengthValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4f46e5',
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  sliderButton: {
    width: 44,
    height: 44,
    backgroundColor: '#4f46e5',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderButtonText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  sliderTrack: {
    flex: 1,
    height: 44,
    backgroundColor: '#e0e7ff',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4f46e5',
  },
  lengthInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  lengthInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 8,
    width: 60,
    fontSize: 16,
    textAlign: 'center',
  },
  optionsContainer: {
    marginBottom: 24,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderRadius: 6,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#4f46e5',
    borderColor: '#4f46e5',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
    flex: 1,
  },
  generateButton: {
    backgroundColor: '#4f46e5',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  generateButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default App;