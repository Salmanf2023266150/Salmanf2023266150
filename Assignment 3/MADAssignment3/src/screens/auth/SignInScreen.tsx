
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';

import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import { users } from './UserStore';

type Props = {
  navigation: any;
};

const SignInScreen: React.FC<Props> = ({ navigation }) => {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!emailOrPhone.trim() || !password) {
      Alert.alert('Error', 'Please enter email/phone and password');
      return;
    }

    const user = users.find(item => {
      const enteredValue = emailOrPhone.trim();

      const emailMatch =
        item.email.toLowerCase() === enteredValue.toLowerCase();

      const phoneMatch =
        item.phoneNumber === enteredValue;

      return (emailMatch || phoneMatch) &&
        item.password === password;
    });

    if (user) {
      Alert.alert('Success', `Welcome ${user.fullName}`);
      navigation.navigate('MainTabs');
    } else {
      Alert.alert('Login Failed', 'Invalid email/phone or password');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backButton}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Sign In</Text>

      <CustomInput
        placeholder="Email Address / Phone Number"
        value={emailOrPhone}
        onChangeText={setEmailOrPhone}
        autoCapitalize="none"
      />

      <CustomInput
        placeholder="Password"
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
      />

      <CustomButton
        title="Log In"
        onPress={handleLogin}
      />

      <Text style={styles.orText}>OR</Text>

      <TouchableOpacity
        style={styles.facebookButton}
        onPress={() =>
          Alert.alert('Facebook Login', 'Facebook login selected')
        }
      >
        <Text style={styles.facebookText}>
          Log In with Facebook
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    fontSize: 16,
    color: '#F45B69',
    marginBottom: 25,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#F45B69',
    textAlign: 'center',
    marginBottom: 30,
  },
  orText: {
    textAlign: 'center',
    marginVertical: 15,
    color: '#777777',
  },
  facebookButton: {
    backgroundColor: '#1877F2',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  facebookText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SignInScreen;
