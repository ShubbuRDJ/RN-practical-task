import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as Device from 'expo-device';
import * as Battery from 'expo-battery';
import { useAuth } from '../../context/AuthContext';

export default function AuthScreen() {
  const [input, setInput] = useState('');

  const [osType, setOsType] = useState<string>('');
  const [osVersion, setOsVersion] = useState<string>('');
  const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
  const [batteryState, setBatteryState] = useState<string>('Unknown');

  const { token, saveToken, deleteToken } = useAuth();
  const navigation = useNavigation<any>();

  useEffect(() => {
    (async () => {
      // Device info
      setOsType(Device.osName ?? 'Unknown');
      setOsVersion(Device.osVersion ?? 'Unknown');

      // Initial battery info
      const level = await Battery.getBatteryLevelAsync();
      setBatteryLevel(Math.round(level * 100));

      const state = await Battery.getBatteryStateAsync();
      setBatteryState(formatBatteryState(state));
    })();

    // 🔋 Subscribe to battery updates
    const levelSub = Battery.addBatteryLevelListener(({ batteryLevel }) => {
      setBatteryLevel(Math.round(batteryLevel * 100));
    });

    const stateSub = Battery.addBatteryStateListener(({ batteryState }) => {
      setBatteryState(formatBatteryState(batteryState));
    });

    return () => {
      levelSub.remove();
      stateSub.remove();
    };
  }, []);

  function formatBatteryState(state: Battery.BatteryState) {
    switch (state) {
      case Battery.BatteryState.CHARGING:
        return 'Charging';
      case Battery.BatteryState.FULL:
        return 'Full';
      case Battery.BatteryState.UNPLUGGED:
        return 'Unplugged';
      case Battery.BatteryState.UNKNOWN:
      default:
        return 'Unknown';
    }
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontWeight: '700', marginBottom: 8 }}>
        Secure Token Storage
      </Text>

      <Text>Current token: {token ?? '(none)'}</Text>

      {/* ✅ System Info */}
      <Text>OS: {osType}</Text>
      <Text>OS Version: {osVersion}</Text>
      <Text>
        Battery: {batteryLevel !== null ? `${batteryLevel}%` : 'Loading...'}
      </Text>
      <Text>Status: {batteryState}</Text>

      {token ? (
        <Button
          title="OK"
          onPress={() =>
            navigation.reset({
              index: 0,
              routes: [{ name: 'RootTabs' }],
            })
          }
        />
      ) : (
        <>
          <TextInput
            placeholder="Enter a token"
            value={input}
            onChangeText={setInput}
            style={{ borderWidth: 1, padding: 8 }}
            autoCapitalize="none"
          />

          <Button
            title="Save Token"
            onPress={async () => {
              await saveToken(input);
            }}
          />
        </>
      )}

      <Button
        title="Delete Token"
        disabled={!token}
        onPress={async () => {
          await deleteToken();
        }}
      />
    </View>
  );
}