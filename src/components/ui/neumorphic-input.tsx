import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import { useTaskNovaTheme } from '@/contexts/theme-context';
import { NeumorphicShadows } from '@/constants/theme';

type NeumorphicInputProps = TextInputProps;

export default function NeumorphicInput(props: NeumorphicInputProps) {
  const { colors, theme } = useTaskNovaTheme();

  return (
    <TextInput
      placeholderTextColor={colors.textSecondary}
      {...props}
      style={[
        styles.input,
        {
          backgroundColor: colors.background,
          color: colors.text,
          borderColor: colors.border,
        },
        NeumorphicShadows[theme].pressed,
        props.style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 15,
  },
});