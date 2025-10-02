import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { Icons } from '../utils/icons';
import { useStyles } from './styles';
import LinearGradient from 'react-native-linear-gradient';

interface ScreenProperties {
  pageTitle: string;
  started: boolean;
  transcript: string;
  transcriptList: string[];

  onSpeak: Function;
  onStartListening: Function;
  onStopListening: Function;
}

export const Screen = (props: ScreenProperties) => {
  const styles = useStyles()
  const started = props.started;
  const transcriptList = props.transcriptList;

  const renderGHeaderTranscriptItem = () => {
    const hasTranscript = transcriptList.length !== 0
    return (
      <View style={styles.headerTranscriptWrapper}>
        {hasTranscript && (<Text style={styles.headerTranscriptText} >{'Tap a row to play'}</Text>)}
      </View>
    )
  }

  const emptyTranscriptView = () => {
    return (
      <View style={styles.emptyTranscriptWrapper}>
        <Text style={styles.emptyTranscriptText}>{'There is nothing to show'}</Text>
      </View>
    )
  }

  const renderTranscriptItem = (index: number, item: string) => {
    return (
      <TouchableOpacity
        key={index}
        style={styles.transcriptWrapper}
        onPress={() => { props.onSpeak(item) }}>
        <Text style={styles.transcript}>{item}</Text>
      </TouchableOpacity>
    )
  }

  return (
    <View style={[styles.container]}>
      <FlatList
        data={[...transcriptList].reverse()}
        style={{ height: '100%' }}
        contentContainerStyle={{ rowGap: 8, margin: 0, padding: 0 }}
        keyExtractor={(item, index) => index?.toString()}
        ListHeaderComponent={renderGHeaderTranscriptItem}
        ListEmptyComponent={emptyTranscriptView}
        renderItem={({ index, item }) => renderTranscriptItem(index, item)}
        onEndReached={() => { }}
        showsVerticalScrollIndicator={true}
      />
      <LinearGradient
        colors={['#00ddff01', '#005ab36b']}
        style={styles.micButtonWrapper}
      >
        <TouchableOpacity
          style={[styles.micButton, started && styles.micButtonActive]}
          onPressIn={() => { props.onStartListening() }}
          onPressOut={() => { props.onStopListening() }}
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