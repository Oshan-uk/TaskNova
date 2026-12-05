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
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/contexts/auth-context';
import { useTaskNovaTheme } from '@/contexts/theme-context';

type AuthMode = 'login' | 'register';

export default function AuthScreen() {
  const { colors, theme } = useTaskNovaTheme();
  const { login, register } = useAuth();

  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isLogin = mode === 'login';
  const isDark = theme === 'dark';

  const background = isDark ? colors.background : '#FFFFFF';
  const textColor = isDark ? colors.text : '#25213A';
  const secondaryColor = isDark ? colors.textSecondary : '#88849A';
  const inputBackground = isDark ? colors.glass : '#FFFFFF';
  const inputBorder = isDark ? colors.glassBorder : '#E9E5F2';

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
      backgroundColor: background,
    },
    scrollContent: {
      flexGrow: 1,
      paddingBottom: 28,
    },
    header: {
      height: 370,
      borderBottomLeftRadius: 40,
      borderBottomRightRadius: 40,
      overflow: 'hidden',
      borderBottomWidth: 1,
      borderLeftWidth: 1,
      borderRightWidth: 1,
      borderColor: 'rgba(255,255,255,0.35)',
    },
    headerGradient: {
      flex: 1,
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 20,
    },
    logoContainer: {
      width: 300,
      height: 250,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 10,
    },
    logoShadow: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      opacity: 0.45,
    },
    logo: {
      width: '100%',
      height: '100%',
    },
    tagline: {
      color: '#FFFFFF',
      fontSize: 12,
      fontWeight: '600',
      marginTop: 5,
      letterSpacing: 0.8,
    },
    form: {
      paddingHorizontal: 25,
      paddingTop: 31,
    },
    heading: {
      color: textColor,
      fontSize: 27,
      fontWeight: '900',
      letterSpacing: -0.7,
    },
    description: {
      color: secondaryColor,
      fontSize: 13,
      lineHeight: 20,
      marginTop: 8,
      marginBottom: 17,
    },
    label: {
      color: textColor,
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 0.8,
      marginTop: 16,
      marginBottom: 9,
    },
    inputContainer: {
      height: 55,
      borderWidth: 1,
      borderColor: inputBorder,
      borderRadius: 16,
      backgroundColor: inputBackground,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 15,
      shadowColor: isDark ? '#000000' : '#B7A9D8',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: isDark ? 0.12 : 0.09,
      shadowRadius: 10,
      elevation: 2,
    },
    inputIcon: {
      marginRight: 12,
    },
    input: {
      flex: 1,
      height: '100%',
      color: textColor,
      fontSize: 14,
    },
    passwordToggle: {
      padding: 6,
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
      height: 56,
      borderRadius: 17,
      backgroundColor: '#7252D6',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 27,
      flexDirection: 'row',
      shadowColor: '#7252D6',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.3,
      shadowRadius: 12,
      elevation: 7,
    },
    submitText: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '800',
    },
    switchContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 24,
      flexWrap: 'wrap',
    },
    switchText: {
      color: secondaryColor,
      fontSize: 13,
    },
    switchAction: {
      color: '#7252D6',
      fontSize: 13,
      fontWeight: '800',
      marginLeft: 5,
    },
    footer: {
      alignItems: 'center',
      marginTop: 27,
    },
    footerText: {
      color: secondaryColor,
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
        <View style={styles.header}>
          <LinearGradient
            colors={['#CDB0FF', '#9871EF', '#7252D6']}
            locations={[0, 0.55, 1]}
            style={styles.headerGradient}
          >
            <View style={styles.logoContainer}>
              {/* Blurred, tinted copy of the logo used as its shadow */}
              <Image
                source={require('@/assets/images/tasknova-splash.png')}
                style={styles.logoShadow}
                contentFit="contain"
                contentPosition="center"
                tintColor="#321064"
                blurRadius={12}
              />
              <Image
                source={require('@/assets/images/tasknova-splash.png')}
                style={styles.logo}
                contentFit="contain"
                contentPosition="center"
              />
            </View>

            <Text style={styles.tagline}>
              Organize your day. Achieve more.
            </Text>
          </LinearGradient>
        </View>

        <View style={styles.form}>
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
              color="#9078D8"
              style={styles.inputIcon}
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor={secondaryColor}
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
              color="#9078D8"
              style={styles.inputIcon}
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor={secondaryColor}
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
                color={secondaryColor}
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
                  color="#9078D8"
                  style={styles.inputIcon}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Confirm your password"
                  placeholderTextColor={secondaryColor}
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
            style={[styles.submitButton, loading && { opacity: 0.7 }]}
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

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              TaskNova • Stay focused. Stay productive.
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}