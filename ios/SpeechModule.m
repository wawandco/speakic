#import <React/RCTBridgeModule.h>
#import <React/RCTEventEmitter.h>

@interface RCT_EXTERN_MODULE(SpeechModule, RCTEventEmitter)

RCT_EXTERN_METHOD(speak:(NSString *)text)
RCT_EXTERN_METHOD(startListening)
RCT_EXTERN_METHOD(stopListening)

@end
