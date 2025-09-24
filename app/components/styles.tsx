import { StyleSheet } from 'react-native';

const useStyles = () =>
  StyleSheet.create({
    container: {
      backgroundColor: '#00ddff09'
    },
    headerTranscriptWrapper: {
      alignItems: 'center',
      marginBottom: 8,
      marginTop: 16,
    },
    headerTranscriptText: {
      fontSize: 14,
      color: "#7e7e7ecf",
    },
    transcriptWrapper: {
      padding: 8,
      marginHorizontal: 22,
      backgroundColor: '#00ddff20',

      borderWidth: 1,
      borderColor: '#00ddff',
      borderRadius: 8,
    },
    transcript: {
      fontSize: 18,
      color: '#7e7e7eff',
    },
    emptyTranscriptWrapper: { alignSelf: 'center' },
    emptyTranscriptText: {
      fontSize: 14,
      color: "#7e7e7ecf",
    },
    micButtonWrapper: {
      position: 'absolute',
      alignSelf: 'center',
      bottom: 0,
      alignContent: 'center',
      alignItems: 'center',
      width: '100%',
    },
    micButton: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: "#4ac3ff",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 20,
      borderWidth: 1,
      borderColor: '#00aaff',
    },
    micButtonActive: {
      backgroundColor: "#ff7675",
      borderWidth: 1,
      borderColor: '#ff6a6aff',
    },
    micDescriptionText: {
      fontSize: 16,
      color: "#252525ff",
      fontWeight: "600",
      textAlign: 'center',
    },
  });

export { useStyles };
