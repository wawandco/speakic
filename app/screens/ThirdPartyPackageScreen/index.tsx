import { useState, useEffect } from 'react';
import Tts from 'react-native-tts';
import Voice from "@react-native-voice/voice";
import DeviceInfo from 'react-native-device-info';
import { Screen } from '../../components/Screen';

export default function ThirdPartyScreen() {
  const [started, setStarted] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [transcriptList, setTranscriptList] = useState<string[]>([]);
  const [isEmulator, setIsEmulator] = useState<boolean | null>(null);

  const startListening = async () => {
    if (isEmulator) {
      setTranscript(Date.now().toString())
      setStarted(true);
      return
    }

    if (started) return

    try {
      await Voice.start("en-US");
      setTranscript("");
    } catch (e) {
      console.log('error STARTING voice recognition: ', e);
    }
  };

  const stopListening = async () => {
    if (isEmulator) {
      setStarted(false);
      return
    }

    try {
      await Voice.stop();
    } catch (e) {
      console.log(e);
    }
  };

  const speak = (item: string) => {
    if (item) {
      Tts.speak(item);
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
    if (!transcript) return

    let array = transcriptList
    array.push(transcript)

    setTranscriptList(array)
  }, [transcript]);

  useEffect(() => {
    const checkEmulator = async () => {
      const result = await DeviceInfo.isEmulator();
      setIsEmulator(result);
    };

    checkEmulator();
  }, []);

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