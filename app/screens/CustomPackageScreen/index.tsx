import { PermissionsAndroid, Platform } from "react-native";
import { useState, useEffect } from "react";
import { Speech } from '../../native/SpeechModule/NativeSpeechModule';
import DeviceInfo from "react-native-device-info";
import { Screen } from "../../components/Screen";

export default function CustomScreen() {
  const [started, setStarted] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [transcriptList, setTranscriptList] = useState<string[]>([
    "Hello, how are you?",
    "This is a sample transcript.",
    "You can tap on any of these to hear them spoken aloud.",
    "React Native makes it easy to build mobile apps.",
  ]);
  const [isEmulator, setIsEmulator] = useState<boolean | null>(null);

  async function requestMicPermission() {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        {
          title: 'Microphone Permission',
          message: 'We need access to your microphone to recognize speech.',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  }

  const stopListening = async () => {
    if (isEmulator) {
      setStarted(false)
      return
    }

    setTimeout(() => {
      Speech.stopListening();
      setStarted(false);
    }, 1000)
  };

  const startListening = async () => {
    const hasPermission = await requestMicPermission();
    if (Platform.OS === 'android' && !hasPermission) {
      return
    }

    if (started) return

    if (isEmulator) {
      setTranscript(Date.now().toString())
      setStarted(true);
      return
    }

    Speech.startListening(
      (t) => {
        setTranscript(t);
        setStarted(true);
      },
      (err) => console.error("Error:", err)
    );
  };

  const speak = (item: string) => {
    if (item) {
      Speech.speak(item);
    }
  };

  useEffect(() => {
    const checkEmulator = async () => {
      const result = await DeviceInfo.isEmulator();
      setIsEmulator(result);
      console.log("Running on emulator?", result);
    };

    checkEmulator();
  }, []);

  useEffect(() => {
    if (!transcript) return

    let array = transcriptList
    array.push(transcript)

    setTranscriptList(array)
  }, [transcript]);

  return (
    <Screen
      pageTitle={'Third Party Implementation'}
      started={started}
      transcript={transcript}
      transcriptList={transcriptList}

      onSpeak={(item: string) => { speak(item) }}
      onStartListening={() => { startListening() }}
      onStopListening={() => { stopListening() }} />
  );
}
