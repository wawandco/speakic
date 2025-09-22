import { NativeModules, NativeEventEmitter, EmitterSubscription } from 'react-native';

const { SpeechModule } = NativeModules;
const speechEvents = new NativeEventEmitter(SpeechModule);

let resultSub: EmitterSubscription | null = null;
let errorSub: EmitterSubscription | null = null;

export const Speech = {
  speak(text: string) {
    SpeechModule.speak(text);
  },

  startListening(onResult: (t: string) => void, onError?: (msg: string) => void) {
    // Clean old listeners if already active
    if (resultSub) resultSub.remove();
    if (errorSub) errorSub.remove();

    resultSub = speechEvents.addListener("onResult", e => onResult(e.transcript));
    if (onError) {
      errorSub = speechEvents.addListener("onError", e => onError(e.message));
    }

    SpeechModule.startListening();
  },

  stopListening() {
    SpeechModule.stopListening();
    if (resultSub) {
      resultSub.remove();
      resultSub = null;
    }
    if (errorSub) {
      errorSub.remove();
      errorSub = null;
    }
  }
};
