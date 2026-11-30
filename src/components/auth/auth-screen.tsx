import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/contexts/auth-context';
import { useTaskNovaTheme } from '@/contexts/theme-context';

type AuthMode = 'login' | 'register';

export default function AuthScreen() {
  const { colors } = useTaskNovaTheme();
  const { login, register } = useAuth();

  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isLogin = mode === 'login';

  const handleAuth = async () => {
    setError('');

    const cleanEmail = email.trim();

    if (!cleanEmail || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);

      if (isLogin) {
        await login(cleanEmail, password);
      } else {
        await register(cleanEmail, password);
      }
    } catch (err: unknown) {
      const firebaseError = err as { code?: string };

      switch (firebaseError.code) {
        case 'auth/email-already-in-use':
          setError('This email is already registered.');
          break;
        case 'auth/invalid-email':
          setError('The email address is invalid.');
          break;
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
        case 'auth/user-not-found':
          setError('Incorrect email or password.');
          break;
        case 'auth/weak-password':
          setError('Please choose a stronger password.');
          break;
        case 'auth/network-request-failed':
          setError('Network error. Please check your connection.');
          break;
        case 'auth/too-many-requests':
          setError('Too many attempts. Please try again later.');
          break;
        default:
          setError('Authentication failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setMode(isLogin ? 'register' : 'login');
    setError('');
    setPassword('');
    setConfirmPassword('');
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContent: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal: 24,
      paddingVertical: 40,
    },
    brand: {
      alignItems: 'center',
      marginBottom: 32,
    },
    logo: {
      width: 76,
      height: 76,
      borderRadius: 25,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 16,
      shadowColor: colors.glow,
      shadowOffset: { width: 0, height: 7 },
      shadowOpacity: 0.4,
      shadowRadius: 14,
      elevation: 9,
    },
    brandName: {
      fontSize: 30,
      fontWeight: '900',
      color: colors.text,
      letterSpacing: 1,
    },
    tagline: {
      fontSize: 13,
      color: colors.textSecondary,
      marginTop: 6,
    },
    card: {
      backgroundColor: colors.glass,
      borderWidth: 1,
      borderColor: colors.glassBorder,
      borderRadius: 26,
      padding: 23,
      shadowColor: colors.glow,
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.12,
      shadowRadius: 15,
      elevation: 5,
    },
    heading: {
      fontSize: 25,
      fontWeight: '800',
      color: colors.text,
      marginBottom: 7,
    },
    description: {
      fontSize: 13,
      color: colors.textSecondary,
      marginBottom: 25,
      lineHeight: 20,
    },
    label: {
      fontSize: 12,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 9,
      marginTop: 15,
    },
    inputContainer: {
      height: 54,
      borderWidth: 1,
      borderColor: colors.glassBorder,
      borderRadius: 15,
      backgroundColor: colors.background,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 15,
    },
    inputIcon: {
      marginRight: 11,
    },
    input: {
      flex: 1,
      height: '100%',
      color: colors.text,
      fontSize: 14,
    },
    passwordToggle: {
      padding: 5,
    },
    errorContainer: {
      backgroundColor: '#E74C3C18',
      borderRadius: 12,
      padding: 12,
      marginTop: 18,
      flexDirection: 'row',
      alignItems: 'center',
    },
    errorText: {
      color: '#E74C3C',
      fontSize: 12,
      flex: 1,
      marginLeft: 8,
    },
    submitButton: {
      height: 55,
      borderRadius: 16,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 25,
      flexDirection: 'row',
      shadowColor: colors.glow,
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.3,
      shadowRadius: 10,
      elevation: 6,
    },
    submitText: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '800',
    },
    switchContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 25,
      flexWrap: 'wrap',
    },
    switchText: {
      color: colors.textSecondary,
      fontSize: 13,
    },
    switchAction: {
      color: colors.primary,
      fontSize: 13,
      fontWeight: '800',
      marginLeft: 5,
    },
    footer: {
      alignItems: 'center',
      marginTop: 28,
    },
    footerText: {
      color: colors.textSecondary,
      fontSize: 11,
    },
  });

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brand}>
          <View style={styles.logo}>
            <Ionicons name="checkmark-done" size={39} color="#FFFFFF" />
          </View>

          <Text style={styles.brandName}>TaskNova</Text>
          <Text style={styles.tagline}>
            Organize your day. Achieve more.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>
            {isLogin ? 'Welcome Back!' : 'Create Account'}
          </Text>

          <Text style={styles.description}>
            {isLogin
              ? 'Sign in to continue managing your tasks.'
              : 'Create your account and start organizing your life.'}
          </Text>

          <Text style={styles.label}>EMAIL ADDRESS</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="mail-outline"
              size={19}
              color={colors.textSecondary}
              style={styles.inputIcon}
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor={colors.textSecondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
          </View>

          <Text style={styles.label}>PASSWORD</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={19}
              color={colors.textSecondary}
              style={styles.inputIcon}
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor={colors.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              editable={!loading}
            />

            <Pressable
              style={styles.passwordToggle}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color={colors.textSecondary}
              />
            </Pressable>
          </View>

          {!isLogin && (
            <>
              <Text style={styles.label}>CONFIRM PASSWORD</Text>

              <View style={styles.inputContainer}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={19}
                  color={colors.textSecondary}
                  style={styles.inputIcon}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Confirm your password"
                  placeholderTextColor={colors.textSecondary}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  editable={!loading}
                />
              </View>
            </>
          )}

          {error !== '' && (
            <View style={styles.errorContainer}>
              <Ionicons name="alert-circle" size={17} color="#E74C3C" />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          <Pressable
            style={[
              styles.submitButton,
              loading && { opacity: 0.7 },
            ]}
            onPress={handleAuth}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.submitText}>
                  {isLogin ? 'Sign In' : 'Create Account'}
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={18}
                  color="#FFFFFF"
                  style={{ marginLeft: 9 }}
                />
              </>
            )}
          </Pressable>

          <View style={styles.switchContainer}>
            <Text style={styles.switchText}>
              {isLogin
                ? "Don't have an account?"
                : 'Already have an account?'}
            </Text>

            <Pressable onPress={switchMode} disabled={loading}>
              <Text style={styles.switchAction}>
                {isLogin ? 'Register' : 'Login'}
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            TaskNova • Stay focused. Stay productive.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}