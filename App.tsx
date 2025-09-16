/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { useState, useEffect } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
  SafeAreaView
} from 'react-native-safe-area-context';
import Tts from 'react-native-tts';
import Voice from "@react-native-voice/voice";
import DeviceInfo from 'react-native-device-info';

function SpeakicScreen() {
  const isDarkMode = useColorScheme() === 'dark';
  const insets = useSafeAreaInsets();
  const [started, setStarted] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isEmulator, setIsEmulator] = useState<boolean | null>(null);

  const stopListening = async () => {
    console.log("stopListening --->");

    if (isEmulator) setStarted(false);

    try {
      await Voice.stop();
    } catch (e) {
      console.log('error STOPPING voice recognition');
      console.log(e);
    }
  };

  const startListening = async () => {
    console.log("startListening --->");

    if (isEmulator) {
      setStarted(true);
      return
    }

    if (started) return

    try {
      await Voice.start("en-US");
      setTranscript("");
    } catch (e) {
      console.log('error STARTING voice recognition');
      console.log(e);
    }
  };


  const speak = () => {
    if (transcript) {
      Tts.speak(transcript);
    }
  };

  useEffect(() => {
    if (isEmulator) {
      console.log("TTS and Voice recognition may not work properly on an emulator.");
      return
    }

    Voice.onSpeechStart = () => setStarted(true);
    Voice.onSpeechEnd = () => setStarted(false);
    Voice.onSpeechResults = (event) => {
      if (event.value && event.value.length > 0) {
        setTranscript(event.value[0]); // take best result
      }
    };

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);


  useEffect(() => {
    console.log("Is started: ", started);
  }, [started]);

  useEffect(() => {
    const checkEmulator = async () => {
      const result = await DeviceInfo.isEmulator();
      setIsEmulator(result);
      console.log("Running on emulator?", result);
    };

    checkEmulator();
  }, []);

  console.log('----> top ', insets.top)
  console.log('----> bottom ', insets.bottom)

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      <Text style={styles.title}>🎙️ Speakic</Text>
      <Text style={styles.text}>Press and hold the mic to start speaking</Text>

      <TouchableOpacity
        style={[styles.micButton, started && styles.micButtonActive]}
        onPressIn={startListening}
        onPressOut={stopListening}
      >
        <Text style={styles.micText}>{started ? 'Listening' : '🎤'}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.ttsButton} onPress={speak}>
        <Text style={styles.ttsText}>🔊 Speak Back</Text>
      </TouchableOpacity>

      <Text style={styles.text}>
        {transcript ? `You said: "${transcript}"` : 'Your transcript will appear here'}
      </Text>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SpeakicScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: "center",
  },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  text: { fontSize: 18, marginVertical: 20, textAlign: "center" },
  micButton: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  micButtonActive: { backgroundColor: "#ff7675" },
  micText: { fontSize: 22 },
  ttsButton: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#74b9ff",
  },
  ttsText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
