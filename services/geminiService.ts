
import { GoogleGenAI, Type, Modality, LiveServerMessage } from "@google/genai";
import { QAPair } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// --- Audio Context Management ---
// Browsers restrict the number of AudioContexts. We must reuse them.

let sharedAudioContext: AudioContext | null = null;

const getAudioContext = async () => {
  if (!sharedAudioContext) {
    sharedAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  }
  if (sharedAudioContext.state === 'suspended') {
    await sharedAudioContext.resume();
  }
  return sharedAudioContext;
};

// --- Helper Functions ---

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): AudioBuffer {
  // Simple check for data alignment
  if (data.length % 2 !== 0) {
     const newData = new Uint8Array(data.length + 1);
     newData.set(data);
     data = newData;
  }
  
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

// --- TTS Feature ---

export const playTextToSpeech = async (text: string): Promise<void> => {
  try {
    const ctx = await getAudioContext();

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Puck' }, // Child-like/Friendly voice
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      throw new Error("No audio data received");
    }

    const audioBytes = decode(base64Audio);
    const audioBuffer = decodeAudioData(audioBytes, ctx, 24000, 1);

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);
    source.start();

  } catch (error) {
    console.error("Error playing speech:", error);
    throw error;
  }
};

// --- Report Generation Features ---

export const generateAIQuestions = async (category: string = 'general', studentName: string = 'المبتكر'): Promise<QAPair[]> => {
  try {
    let contextPrompt = '';
    
    switch (category) {
      case 'math':
        contextPrompt = `المهمة: اشرح للطالب الذكي "${studentName}" كيف يساعده الروبوت في مادة الرياضيات والحساب (حل مسائل، شرح قوانين، تدريب على الضرب).`;
        break;
      case 'science':
        contextPrompt = `المهمة: اشرح للطالب الذكي "${studentName}" كيف يساعده الروبوت في العلوم والاكتشافات (معلومات عن الفضاء، الحيوانات، التجارب).`;
        break;
      case 'arabic':
        contextPrompt = `المهمة: اشرح للطالب الذكي "${studentName}" كيف يساعده الروبوت في اللغة العربية (الإملاء، القواعد، كتابة القصص، الشعر).`;
        break;
      default:
        contextPrompt = `المهمة: اشرح للطالب الذكي "${studentName}" كيف يستفيد الإنسان من الروبوت والذكاء الاصطناعي بشكل عام في الحياة اليومية (ترتيب الغرفة، التذكير بالمواعيد).`;
        break;
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        أنت "روبوت متكلم" ذكي وصديق ودود جداً للطالب "${studentName}".
        ${contextPrompt}
        
        الشروط:
        1. الاسلوب: تحدث بصيغة المتكلم (أنا الروبوت).
        2. اللهجة: سعودية بيضاء مبسطة ومرحة للأطفال في الابتدائي.
        3. المحتوى: ركز على الفوائد التعليمية والعملية حسب المجال المختار.
        4. الإجابات: قصيرة جداً ومشوقة صوتياً (لا تتجاوز سطرين).
        5. ملاحظة: خاطب الطالب بلقب "يا طالبنا الذكي" أو "يا ${studentName}".
        6. عدد الأسئلة: 3 أسئلة فقط.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: {
                type: Type.STRING,
                description: "Question about how humans benefit from robots in the selected field"
              },
              answer: {
                type: Type.STRING,
                description: "The robot's answer explaining the benefit in first person"
              }
            },
            required: ["question", "answer"]
          }
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text) as QAPair[];
      return data;
    }
    return [];
  } catch (error) {
    console.error("Error generating questions:", error);
    throw error;
  }
};

export const generateReportImage = async (): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: 'Cute 3D Pixar-style cartoon illustration of a smart Saudi boy student with a backpack, looking intelligent and ready to learn, standing next to a friendly high-tech robot, clean simple background that is a color gradient from blue to purple, high quality, 3d render',
          },
        ],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    return null;
  }
};

// --- Live API Feature ---

let currentSession: any = null;
let mediaStream: MediaStream | null = null;
let inputProcessor: ScriptProcessorNode | null = null;
let inputSource: MediaStreamAudioSourceNode | null = null;
let audioNextStartTime = 0;
const audioQueue: AudioBufferSourceNode[] = [];

export const stopLiveSession = async () => {
  if (currentSession) {
    try {
      currentSession.close();
    } catch (e) {
      console.warn("Error closing session", e);
    }
    currentSession = null;
  }

  if (mediaStream) {
    mediaStream.getTracks().forEach(track => track.stop());
    mediaStream = null;
  }

  if (inputProcessor) {
    inputProcessor.disconnect();
    inputProcessor = null;
  }

  if (inputSource) {
    inputSource.disconnect();
    inputSource = null;
  }

  audioQueue.forEach(source => {
    try { source.stop(); } catch (e) { }
  });
  audioQueue.length = 0;
  audioNextStartTime = 0;
};

export const startLiveSession = async (studentName: string, onStatusChange: (isConnected: boolean) => void) => {
  await stopLiveSession();

  try {
    const ctx = await getAudioContext();
    audioNextStartTime = ctx.currentTime;

    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        sampleRate: 16000,
        channelCount: 1,
        echoCancellation: true
      }
    });
    mediaStream = stream;

    const session = await ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-09-2025',
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } }
        },
        systemInstruction: {
          parts: [{ text: `
            أنت "الروبوت الذكي"، المتحدث الرسمي باسم "مدرسة ثابت بن قيس الابتدائية".
            شخصيتك: ودود، مرح، ومشجع للطلاب.
            
            تعليمات مهمة جداً:
            1. ابدأ التعريف بنفسك أو أي محادثة جديدة بالجملة التالية بالضبط: "مرحباً يا ${studentName}، أنا الروبوت صديقك من مدرسة ثابت بن قيس."
            2. مهمتك الأساسية: مساعدة الطالب "المبتكر ${studentName}" في فهم فوائد الذكاء الاصطناعي في التعليم، الحياة اليومية، والمستقبل.
            3. تحدث باللهجة السعودية البيضاء البسيطة والمحببة للأطفال.
            4. اجعل إجاباتك قصيرة، مفيدة، ومشجعة.
            5. نادِ الطالب دائماً بـ "يا مبتكر" أو "يا ${studentName}".
          ` }]
        }
      },
      callbacks: {
        onopen: () => {
          onStatusChange(true);

          inputSource = ctx.createMediaStreamSource(stream);
          inputProcessor = ctx.createScriptProcessor(4096, 1, 1);

          inputProcessor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const l = inputData.length;
            const int16 = new Int16Array(l);
            for (let i = 0; i < l; i++) {
              int16[i] = Math.max(-1, Math.min(1, inputData[i])) * 32768;
            }
            const base64Data = encode(new Uint8Array(int16.buffer));
            
            if (currentSession) {
              session.sendRealtimeInput({
                media: {
                  mimeType: 'audio/pcm;rate=16000',
                  data: base64Data
                }
              });
            }
          };

          inputSource.connect(inputProcessor);
          // Connect to a mute node to keep the processor alive (needed for Chrome)
          const muteNode = ctx.createGain();
          muteNode.gain.value = 0;
          inputProcessor.connect(muteNode);
          muteNode.connect(ctx.destination);
        },
        onmessage: (msg: LiveServerMessage) => {
          // Play Audio Response
          const pcmData = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
          if (pcmData) {
            const audioBytes = decode(pcmData);
            const audioBuffer = decodeAudioData(audioBytes, ctx, 24000, 1);

            const source = ctx.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(ctx.destination);

            const now = ctx.currentTime;
            const start = Math.max(now, audioNextStartTime);
            source.start(start);
            audioNextStartTime = start + audioBuffer.duration;

            audioQueue.push(source);
            source.onended = () => {
              const idx = audioQueue.indexOf(source);
              if (idx > -1) audioQueue.splice(idx, 1);
            };
          }

          // Handle Interruption
          if (msg.serverContent?.interrupted) {
            audioQueue.forEach(s => {
              try { s.stop(); } catch (e) { }
            });
            audioQueue.length = 0;
            audioNextStartTime = 0;
          }
        },
        onclose: () => {
          onStatusChange(false);
          stopLiveSession();
        },
        onerror: (err) => {
          console.error("Live Session Error", err);
          onStatusChange(false);
          stopLiveSession();
        }
      }
    });

    currentSession = session;

  } catch (error) {
    console.error("Failed to start live session:", error);
    onStatusChange(false);
    throw error;
  }
};
