import Foundation
import React
import AVFoundation
import Speech

@objc(SpeechModule)
class SpeechModule: RCTEventEmitter {
  private let synthesizer = AVSpeechSynthesizer()
  private let recognizer = SFSpeechRecognizer(locale: Locale(identifier: "en-US"))
  private var recognitionTask: SFSpeechRecognitionTask?
  private var recognitionRequest: SFSpeechAudioBufferRecognitionRequest?
  private let audioEngine = AVAudioEngine()

  // MARK: - Exposed methods
  @objc(speak:)
  func speak(_ text: String) {
    let session = AVAudioSession.sharedInstance()
    try? session.setCategory(.playback, mode: .default, options: [])
    try? session.setActive(true, options: [])

    print("Speaking: \(text)")
    let utterance = AVSpeechUtterance(string: text)
    utterance.voice = AVSpeechSynthesisVoice(language: "en-US")
    synthesizer.speak(utterance)
  }

  @objc
  func startListening() {
    SFSpeechRecognizer.requestAuthorization { status in
      guard status == .authorized else {
        self.sendEvent(withName: "onError", body: ["message": "Speech recognition not authorized"])
        return
      }
      DispatchQueue.main.async { self.beginRecognition() }
    }
  }
  
  @objc
  func stopListening() {
    if audioEngine.isRunning {
      audioEngine.stop()
      audioEngine.inputNode.removeTap(onBus: 0)
      recognitionRequest?.endAudio()
    }
    recognitionTask?.cancel()
    recognitionTask = nil

    do {
      try AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
    } catch {
      sendEvent(withName: "onError", body: ["message": "Failed to deactivate session: \(error.localizedDescription)"])
    }
  }

  // MARK: - Private recognition logic
  private func beginRecognition() {
    // 1. Configure audio session
    let audioSession = AVAudioSession.sharedInstance()
    do {
      try audioSession.setCategory(.record, mode: .measurement, options: .duckOthers)
      try audioSession.setActive(true, options: .notifyOthersOnDeactivation)
    } catch {
      sendEvent(withName: "onError", body: ["message": "Audio session error: \(error.localizedDescription)"])
      return
    }

    // 2. Cancel existing task if needed
    recognitionTask?.cancel()
    recognitionTask = nil

    // 3. Reset input node remove any existing taps
    let inputNode = audioEngine.inputNode
    inputNode.removeTap(onBus: 0)

    recognitionRequest = SFSpeechAudioBufferRecognitionRequest()
    guard let recognitionRequest = recognitionRequest,
          let recognizer = recognizer, recognizer.isAvailable else { return }

    recognitionTask = recognizer.recognitionTask(with: recognitionRequest) { result, error in
      if let error = error {
        self.sendEvent(withName: "onError", body: ["message": error.localizedDescription])
      } else if let result = result {
        self.sendEvent(withName: "onResult", body: ["transcript": result.bestTranscription.formattedString])
      }
    }

    let recordingFormat = inputNode.outputFormat(forBus: 0)
    inputNode.installTap(onBus: 0, bufferSize: 1024, format: recordingFormat) { buffer, _ in
      self.recognitionRequest?.append(buffer)
    }

    audioEngine.prepare()
    do {
      try audioEngine.start()
    } catch {
      sendEvent(withName: "onError", body: ["message": "Audio engine error: \(error.localizedDescription)"])
    }
  }


  // MARK: - Events
  override func supportedEvents() -> [String]! {
    return ["onResult", "onError"]
  }
}
