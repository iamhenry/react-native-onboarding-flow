import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { OnboardingFlow } from 'react-native-onboarding-flow';

const exampleImage = {
  uri: 'https://reactnative.dev/img/tiny_logo.png',
};

const slides = [
  {
    id: 'welcome',
    media: {
      type: 'image' as const,
      source: exampleImage,
      width: 180,
      height: 180,
      borderRadius: 40,
    },
    title: 'Local source loaded',
    description: 'Edit src and Fast Refresh will update this simulator.',
    animation: 'scaleIn' as const,
  },
  {
    id: 'paywall',
    media: {
      type: 'image' as const,
      source: exampleImage,
      width: 180,
      height: 180,
      borderRadius: 90,
    },
    title: 'Paywall is next',
    description: 'Continue to verify the injected paywall flow.',
    animation: 'slideUp' as const,
  },
];

type ExamplePaywallProps = {
  onComplete?: () => void;
};

function ExamplePaywall({ onComplete }: ExamplePaywallProps) {
  return (
    <View style={styles.paywall}>
      <Text style={styles.eyebrow}>EXAMPLE PAYWALL</Text>
      <Text style={styles.paywallTitle}>Paywall rendered</Text>
      <Text style={styles.paywallBody}>
        Consumer apps can replace this with their own RevenueCat component.
      </Text>
      <Button title="Complete" onPress={onComplete} />
    </View>
  );
}

export default function App() {
  const [visible, setVisible] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Onboarding Flow</Text>
      <Button title="Show onboarding" onPress={() => setVisible(true)} />
      <OnboardingFlow
        slides={slides}
        visible={visible}
        onComplete={() => setVisible(false)}
        showPaywall
        paywallComponent={<ExamplePaywall />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f4f7f1',
  },
  title: {
    marginBottom: 12,
    color: '#263a22',
    fontSize: 24,
    fontWeight: '700',
  },
  paywall: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    backgroundColor: '#edf3e8',
  },
  eyebrow: {
    marginBottom: 12,
    color: '#55734b',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  paywallTitle: {
    marginBottom: 12,
    color: '#263a22',
    fontSize: 30,
    fontWeight: '800',
  },
  paywallBody: {
    marginBottom: 24,
    color: '#53604f',
    fontSize: 16,
    lineHeight: 23,
    textAlign: 'center',
  },
});
