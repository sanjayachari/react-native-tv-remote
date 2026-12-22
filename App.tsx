import './src/polyfills';
import React, {useState, useEffect, useRef} from 'react';
import {View, StyleSheet, SafeAreaView, StatusBar, Pressable, Text, TextInput, ScrollView} from 'react-native';
import {AndroidRemote, RemoteKeyCode, RemoteDirection} from 'react-native-androidtv-remote';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY_IP = '@tv_remote_ip';
const STORAGE_KEY_CERT = '@tv_remote_cert';
const GREY = '#F3F4F6';

type Status = 'disconnected' | 'connecting' | 'pairing' | 'connected' | 'error';

function Btn({label, onPress, style, textStyle}: any) {
  return (
    <Pressable
      onPress={onPress}
      android_disableSound
      style={({pressed}) => [styles.btn, style, pressed && styles.pressed]}>
      <Text style={[styles.btnText, textStyle]}>{label}</Text>
    </Pressable>
  );
}

function App(): React.JSX.Element {
  const [ip, setIp] = useState('');
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<Status>('disconnected');
  const [error, setError] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState('');
  const remote = useRef<any>(null);
  const certRef = useRef<any>(null);

  const stop = () => {
    remote.current?.stop();
    remote.current = null;
  };

  useEffect(() => {
    (async () => {
      try {
        const savedIp = await AsyncStorage.getItem(STORAGE_KEY_IP);
        const savedCert = await AsyncStorage.getItem(STORAGE_KEY_CERT);
        if (savedCert) certRef.current = JSON.parse(savedCert);
        if (savedIp) setIp(savedIp);
        else setShowSettings(true);
      } catch (e) {
        setShowSettings(true);
      }
    })();
    return stop;
  }, []);

  const connect = async () => {
    const host = ip.trim();
    if (!host) return;
    stop();
    setStatus('connecting');
    setError('');
    console.log('Connecting to:', host);
    const tv = new AndroidRemote(host, {
      pairing_port: 6467,
      remote_port: 6466,
      service_name: 'com.androidtvremote.personal',
      systeminfo: {manufacturer: 'default-manufacturer', model: 'default-model'},
      cert: {
        key: certRef.current?.key || null,
        cert: certRef.current?.cert || null,
        androidKeyStore: 'AndroidKeyStore',
        certAlias: 'androidtv-remote-cert',
        keyAlias: 'androidtv-remote-key',
      },
    });
    remote.current = tv;
    tv.on('secret', () => {
      console.log('Secret event received - TV wants pairing code');
      setStatus('pairing');
    });
    tv.on('ready', async () => {
      console.log('Ready event received - connection successful');
      certRef.current = tv.getCertificate();
      setStatus('connected');
      setShowSettings(false);
      setCode('');
      await AsyncStorage.setItem(STORAGE_KEY_CERT, JSON.stringify(certRef.current));
      await AsyncStorage.setItem(STORAGE_KEY_IP, host);
    });
    tv.on('error', (e: any) => {
      console.error('Remote error:', e);
      const msg = e?.message || 'Connection failed';
      setError(msg + '. WiFi IP may have changed - check your TV IP address.');
      setStatus('error');
    });
    tv.on('unpaired', () => {
      console.log('Unpaired event received');
      certRef.current = null;
      AsyncStorage.removeItem(STORAGE_KEY_CERT);
      setStatus('disconnected');
      setError('TV unpaired. Connect to pair again.');
    });
    try {
      console.log('Starting connection...');
      await tv.start();
      console.log('Connection started successfully');
    } catch (e: any) {
      console.error('Connection failed:', e);
      setError(e?.message || 'Connection failed');
      setStatus('error');
    }
  };

  const disconnect = () => {
    stop();
    setStatus('disconnected');
    setCode('');
  };

  const send = (key: any) => {
    if (status !== 'connected') {
      setShowSettings(true);
      return;
    }
    remote.current?.sendKey(key, RemoteDirection.SHORT);
  };

  const sendName = (name: string) => send((RemoteKeyCode as any)['KEYCODE_' + name]);

  // Send only what changed in the text box to the TV
  const type = (next: string) => {
    let same = 0;
    while (same < text.length && text[same] === next[same]) same++;
    for (let i = same; i < text.length; i++) sendName('DEL');
    for (const ch of next.slice(same).toUpperCase()) {
      if (/[A-Z0-9]/.test(ch)) sendName(ch);
      else if (ch === ' ') sendName('SPACE');
    }
    setText(next);
  };

  const idle = status === 'disconnected' || status === 'error';

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <Pressable style={styles.header} onPress={() => setShowSettings(v => !v)}>
        <Text style={styles.title}>TV Remote</Text>
        <Text style={styles.hint}>{status} · tap to set up</Text>
      </Pressable>
      {!!error && <Text style={styles.hint}>{error}</Text>}

      {status === 'pairing' ? (
        <View style={styles.panel}>
          <Text style={styles.hint}>Enter the code shown on your TV</Text>
          <TextInput style={styles.input} value={code} onChangeText={setCode}
            autoCapitalize="characters" autoCorrect={false} maxLength={6} />
          <Btn label="Pair" style={styles.wide} onPress={() => {
            console.log('Submitting pairing code:', code.trim());
            remote.current?.sendPairingCode(code.trim());
          }} />
          <Btn label="Cancel" style={styles.wide} onPress={disconnect} />
        </View>
      ) : showSettings ? (
        <View style={styles.panel}>
          <TextInput style={styles.input} value={ip} onChangeText={setIp}
            placeholder="TV IP address" placeholderTextColor="#777" keyboardType="numeric" />
          <Btn label={idle ? 'Connect' : 'Disconnect'} style={styles.wide} onPress={idle ? connect : disconnect} />
          <Btn label="Close" style={styles.wide} onPress={() => setShowSettings(false)} />
        </View>
      ) : (
        <ScrollView style={styles.full} contentContainerStyle={styles.remote} keyboardShouldPersistTaps="always">
          <Pressable
            accessibilityLabel="Power"
            onPress={() => sendName('POWER')}
            style={({pressed}) => [styles.btn, styles.round, styles.power, pressed && styles.pressed]}>
            <View style={styles.powerRing} />
            <View style={styles.powerLine} />
          </Pressable>
          <View style={styles.pad}>
            <Btn label="▲" style={styles.round} onPress={() => send(RemoteKeyCode.KEYCODE_DPAD_UP)} />
            <View style={styles.row}>
              <Btn label="◀" style={styles.round} onPress={() => send(RemoteKeyCode.KEYCODE_DPAD_LEFT)} />
              <Btn label="OK" style={styles.ok} onPress={() => send(RemoteKeyCode.KEYCODE_DPAD_CENTER)} />
              <Btn label="▶" style={styles.round} onPress={() => send(RemoteKeyCode.KEYCODE_DPAD_RIGHT)} />
            </View>
            <Btn label="▼" style={styles.round} onPress={() => send(RemoteKeyCode.KEYCODE_DPAD_DOWN)} />
          </View>
          <View style={styles.spread}>
            <Btn label="Vol −" style={styles.pill} onPress={() => sendName('VOLUME_DOWN')} />
            <Btn label="Vol +" style={styles.pill} onPress={() => sendName('VOLUME_UP')} />
          </View>
          <View style={styles.row}>
            <Btn label="Back" style={styles.pill} onPress={() => send(RemoteKeyCode.KEYCODE_BACK)} />
            <Btn label="Home" style={styles.pill} onPress={() => send(RemoteKeyCode.KEYCODE_HOME)} />
          </View>
          <Btn label={typing ? 'Hide keyboard' : '⌨ Keyboard'} style={styles.wide}
            onPress={() => { setTyping(!typing); setText(''); }} />
          {typing && (
            <TextInput style={styles.input} value={text} onChangeText={type} autoFocus
              autoCorrect={false} autoCapitalize="none" keyboardType="visible-password"
              placeholder="Type here" placeholderTextColor="#777"
              blurOnSubmit={false} onSubmitEditing={() => sendName('ENTER')} />
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#000', alignItems: 'center'},
  header: {alignItems: 'center', paddingTop: 40, paddingBottom: 12},
  title: {color: GREY, fontSize: 22, fontWeight: '600'},
  hint: {color: '#9CA3AF', fontSize: 14, marginTop: 4, textAlign: 'center'},
  full: {alignSelf: 'stretch'},
  remote: {flexGrow: 1, justifyContent: 'center', alignItems: 'center', gap: 24, paddingVertical: 16},
  spread: {alignSelf: 'stretch', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24},
  power: {backgroundColor: '#DC2626'},
  powerRing: {width: 30, height: 30, borderRadius: 15, borderWidth: 3, borderColor: '#FFF'},
  powerLine: {position: 'absolute', top: 18, width: 9, height: 22, backgroundColor: '#FFF', borderColor: '#DC2626', borderLeftWidth: 3, borderRightWidth: 3},
  pad: {alignItems: 'center', gap: 14},
  row: {flexDirection: 'row', alignItems: 'center', gap: 14},
  panel: {flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16},
  input: {width: 260, color: GREY, borderColor: '#444', borderWidth: 1, borderRadius: 14, padding: 14, fontSize: 18, textAlign: 'center'},
  btn: {backgroundColor: GREY, alignItems: 'center', justifyContent: 'center'},
  pressed: {opacity: 0.6, transform: [{scale: 0.94}]},
  btnText: {color: '#000', fontSize: 18, fontWeight: '600'},
  round: {width: 76, height: 76, borderRadius: 38},
  ok: {width: 96, height: 96, borderRadius: 48},
  pill: {width: 130, height: 56, borderRadius: 28},
  wide: {width: 260, height: 54, borderRadius: 27},
});

export default App;