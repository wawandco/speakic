import { Text, TouchableOpacity, FlatList, View, PermissionsAndroid, Platform } from "react-native";
import { useState, useEffect } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Speech } from '../../native/SpeechModule/NativeSpeechModule';
import { Icons } from "../../utils/icons";
import { useStyles } from "../styles";
import DeviceInfo from "react-native-device-info";
import LinearGradient from "react-native-linear-gradient";

export default function CustomScreen() {
  const styles = useStyles()
  const insets = useSafeAreaInsets();
  const [started, setStarted] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [transcriptList, setTranscriptList] = useState<string[]>([]);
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
