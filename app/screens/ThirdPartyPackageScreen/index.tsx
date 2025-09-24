import { useState, useEffect } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icons } from '../../utils/icons';
import { useStyles } from '../styles';
import Tts from 'react-native-tts';
import Voice from "@react-native-voice/voice";
import DeviceInfo from 'react-native-device-info';
import LinearGradient from 'react-native-linear-gradient';

export default function ThirdPartyScreen() {
  const styles = useStyles()
  const insets = useSafeAreaInsets();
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

  const renderGHeaderTranscriptItem = () => {
    const hasTranscript = transcriptList.length !== 0
    return (
      <View style={styles.headerTranscriptWrapper}>
        {hasTranscript && (<Text style={styles.headerTranscriptText} >{'Tap to play'}</Text>)}
      </View>
    )
  }

  const renderTranscriptItem = (index: number, item: string) => {
    return (
      <TouchableOpacity style={styles.transcriptWrapper} onPress={() => { speak(item) }}>
        <Text style={styles.transcript}>{item}</Text>
      </TouchableOpacity>
    )
  }

  const emptyTranscriptView = () => {
    return (
      <View style={styles.emptyTranscriptWrapper}>
        <Text style={styles.emptyTranscriptText}>{'There is nothing to show'}</Text>
      </View>
    )
  }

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
    <View style={[styles.container]}>
      <FlatList
        data={[...transcriptList].reverse()}
        style={{ paddingTop: insets.top, height: '100%' }}
        contentContainerStyle={{ rowGap: 8, margin: 0, padding: 0 }}
        keyExtractor={(item, index) => index?.toString()}
        ListHeaderComponent={renderGHeaderTranscriptItem}
        renderItem={({ index, item }) => renderTranscriptItem(index, item)}
        ListEmptyComponent={emptyTranscriptView}
        onEndReached={() => { }}
        showsVerticalScrollIndicator={true}
      />
      <LinearGradient
        colors={['#00ddff01', '#00ddff89']}
        style={styles.micButtonWrapper}
      >
        <TouchableOpacity
          style={[styles.micButton, started && styles.micButtonActive]}
          onPressIn={startListening}
          onPressOut={stopListening}
        >
          <Icons.microphone width={36} height={36} fill={"#fff"} />
        </TouchableOpacity>
        <View style={{ marginBottom: 16 }}>
          <Text style={styles.micDescriptionText}>{started ? 'Listening...' : 'Hold to speak'}</Text>
        </View>
      </LinearGradient>
    </View>
  );
}