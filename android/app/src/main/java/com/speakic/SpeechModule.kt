package com.speakic

import android.speech.tts.TextToSpeech
import android.speech.SpeechRecognizer
import android.speech.RecognizerIntent
import android.content.Intent
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule.RCTDeviceEventEmitter
import java.util.*
import android.util.Log

class SpeechModule(reactContext: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactContext), TextToSpeech.OnInitListener {

  private var tts: TextToSpeech? = null
  private var speechRecognizer: SpeechRecognizer? = null
  private val mainHandler = Handler(Looper.getMainLooper())

  override fun getName() = "SpeechModule"

  init {
    mainHandler.post {
      tts = TextToSpeech(reactApplicationContext, this)
      speechRecognizer = SpeechRecognizer.createSpeechRecognizer(reactApplicationContext)
      speechRecognizer?.setRecognitionListener(object : android.speech.RecognitionListener {
        override fun onResults(results: Bundle?) {
          val matches = results?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
          val transcript = matches?.joinToString(" ") ?: ""
          Log.d("SpeechModule onResults ", "Transcript: $transcript")
          sendEvent("onResult", Arguments.createMap().apply {
            putString("transcript", transcript)
          })
        }

        override fun onError(error: Int) {
          Log.e("SpeechModule", "Error: $error")
          sendEvent("onError", Arguments.createMap().apply {
            putString("message", "Error code $error")
          })
        }

        override fun onReadyForSpeech(params: Bundle?) {}
        override fun onBeginningOfSpeech() {}
        override fun onRmsChanged(rmsdB: Float) {}
        override fun onBufferReceived(buffer: ByteArray?) {}
        override fun onEndOfSpeech() {}
        override fun onPartialResults(partialResults: Bundle?) {}
        override fun onEvent(eventType: Int, params: Bundle?) {}
      })
    }
  }

  // Exposed methods
  @ReactMethod
  fun speak(text: String) {
    mainHandler.post {
      tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, null)
    }
  }

  @ReactMethod
  fun startListening() {
    mainHandler.post {
      val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
        putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
        putExtra(RecognizerIntent.EXTRA_LANGUAGE, Locale.getDefault())
        putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
      }
      speechRecognizer?.startListening(intent)
    }
  }

  @ReactMethod
  fun stopListening() {
    mainHandler.post {
      speechRecognizer?.stopListening()
    }
  }

  override fun onInit(status: Int) {}

  private fun sendEvent(event: String, params: WritableMap) {
    reactApplicationContext
      .getJSModule(RCTDeviceEventEmitter::class.java)
      .emit(event, params)
  }

  @ReactMethod
  fun addListener(eventName: String) {}

  @ReactMethod
  fun removeListeners(count: Int) {}

  override fun getConstants(): MutableMap<String, Any> {
    return mutableMapOf(
      "events" to listOf("onResult", "onError")
    )
  }
}
