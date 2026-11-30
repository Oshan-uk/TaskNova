import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

type AddTabButtonProps = {
  onPress?: (event: any) => void;
};

export default function AddTabButton({ onPress }: AddTabButtonProps) {
  return (
    <View pointerEvents="box-none" style={styles.slot}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Create new task"
        onPress={onPress}
        style={styles.fabBase}
      >
        {({ pressed }) => (
          <View style={styles.fabWell}>
            <View style={[styles.fabEdge, pressed && styles.fabEdgePressed]}>
              <View style={[styles.fabFace, pressed && styles.fabFacePressed]}>
                <View style={styles.fabGloss} />
                <Ionicons
                  name="add"
                  size={34}
                  color="#FFFFFF"
                  style={styles.fabIcon}
                />
              </View>
            </View>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  slot: {
    flex: 1,
    alignItems: 'center',
  },
  fabBase: {
    marginTop: -26,
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#EDE9FE',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2E1065',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 14,
  },
  fabWell: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#C4B5FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabEdge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#4C1D95',
  },
  fabEdgePressed: {
    backgroundColor: '#5B21B6',
  },
  fabFace: {
    width: 60,
    height: 55,
    borderRadius: 30,
    backgroundColor: '#7C3AED',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  fabFacePressed: {
    backgroundColor: '#6D28D9',
    transform: [{ translateY: 4 }],
  },
  fabGloss: {
    position: 'absolute',
    top: 3,
    width: 44,
    height: 22,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.28)',
  },
  fabIcon: {
    textShadowColor: 'rgba(46, 16, 101, 0.7)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 2,
  },
});