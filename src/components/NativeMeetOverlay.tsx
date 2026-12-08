import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  DeviceEventEmitter,
  KeyboardAvoidingView,
  Modal,
  NativeModules,
  Platform,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
let ScreenOrientation: typeof import('expo-screen-orientation') | null = null;
try {
  ScreenOrientation = require('expo-screen-orientation');
} catch {
  ScreenOrientation = null;
}
type LiveKitMod = typeof import('@livekit/react-native');
type LiveKitWebRTCMod = typeof import('@livekit/react-native-webrtc');

let LiveKitModule: LiveKitMod | null = null;
let LiveKitWebRTCModule: LiveKitWebRTCMod | null = null;
if (NativeModules.WebRTCModule) {
  try {
    LiveKitModule = require('@livekit/react-native');
    LiveKitWebRTCModule = require('@livekit/react-native-webrtc');
  } catch {
    LiveKitModule = null;
    LiveKitWebRTCModule = null;
  }
}

const noopAudioSession = {
  startAudioSession: async () => {},
  stopAudioSession: async () => {},
  configureAudio: async () => {},
} as unknown as LiveKitMod['AudioSession'];

const AudioSession: LiveKitMod['AudioSession'] = LiveKitModule?.AudioSession ?? noopAudioSession;
const LiveKitRoom: LiveKitMod['LiveKitRoom'] = (LiveKitModule?.LiveKitRoom ?? (() => null)) as LiveKitMod['LiveKitRoom'];
const registerGlobals = LiveKitModule?.registerGlobals;
const useDataChannel: LiveKitMod['useDataChannel'] = (LiveKitModule?.useDataChannel ?? (() => ({ send: async () => {}, message: undefined, isSending: false }))) as LiveKitMod['useDataChannel'];
const useLocalParticipant: LiveKitMod['useLocalParticipant'] = (LiveKitModule?.useLocalParticipant ?? (() => ({ localParticipant: null, isMicrophoneEnabled: false, isCameraEnabled: false }))) as unknown as LiveKitMod['useLocalParticipant'];
const useParticipants: LiveKitMod['useParticipants'] = (LiveKitModule?.useParticipants ?? (() => [])) as LiveKitMod['useParticipants'];
const useTracks: LiveKitMod['useTracks'] = (LiveKitModule?.useTracks ?? (() => [])) as LiveKitMod['useTracks'];
const VideoTrack: LiveKitMod['VideoTrack'] = (LiveKitModule?.VideoTrack ?? (() => null)) as LiveKitMod['VideoTrack'];
const isTrackReference: LiveKitMod['isTrackReference'] = (LiveKitModule?.isTrackReference ?? (() => false)) as LiveKitMod['isTrackReference'];
const startIOSPIP: LiveKitWebRTCMod['startIOSPIP'] = (LiveKitWebRTCModule?.startIOSPIP ?? (() => {})) as LiveKitWebRTCMod['startIOSPIP'];
import { Track } from 'livekit-client';
import { PORTAL_BASE_URL } from '@/constants/portal';
import { NativeMeetSession, usePortal } from '@/context/PortalContext';
import { isChatMessageBlocked } from '@/lib/chatFilter';

let globalsRegistered = false;
function ensureLiveKitGlobals() {
  if (!globalsRegistered && registerGlobals) {
    try {
      registerGlobals();
      globalsRegistered = true;
    } catch {
      // Ignore if already registered
    }
  }
}

interface PendingJoinRequest {
  id: number;
  identity: string;
  user_name: string;
  user_role?: string;
}

async function meetApiCall(
  code: string,
  path: string,
  nativeAuth: string,
  method: 'GET' | 'POST' = 'POST',
  body?: Record<string, unknown>
) {
  const res = await fetch(`${PORTAL_BASE_URL}/api/mobile/meet/${encodeURIComponent(code)}${path}`, {
    method,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Meet-Auth': nativeAuth,
    },
    ...(method === 'POST' ? { body: JSON.stringify(body || {}) } : {}),
  });
  return await res.json();
}

function ActiveRoomStage({
  session,
  initialMic,
  initialCam,
  isStealth,
  onLeave,
  isMinimized,
  isInOsPiP,
  onToggleMinimize,
}: {
  session: NativeMeetSession;
  initialMic: boolean;
  initialCam: boolean;
  isStealth: boolean;
  onLeave: () => void;
  isMinimized: boolean;
  isInOsPiP: boolean;
  onToggleMinimize: () => void;
}) {
  const { localParticipant } = useLocalParticipant();
  const participants = useParticipants();
  const tracks = useTracks(
    [
      { source: Track.Source.Camera, withPlaceholder: true },
      { source: Track.Source.ScreenShare, withPlaceholder: false },
    ],
    { onlySubscribed: false }
  );

  const [micOn, setMicOn] = useState(isStealth ? false : initialMic);
  const [camOn, setCamOn] = useState(isStealth ? false : initialCam);
  const [isBackCam, setIsBackCam] = useState(false);
  const [requireApproval, setRequireApproval] = useState(session.requireApproval);
  const [spotlightKey, setSpotlightKey] = useState<string | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [participantsOpen, setParticipantsOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ id: string; sender: string; text: string; time: string }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [unreadChat, setUnreadChat] = useState(0);
  const [pendingReqs, setPendingReqs] = useState<PendingJoinRequest[]>([]);
  const [elapsedSec, setElapsedSec] = useState(0);
  const pipVideoRef = useRef<any>(null);

  const { send: sendDataMessage } = useDataChannel((msg) => {
    try {
      const decoded = new TextDecoder().decode(msg.payload);
      const parsed = JSON.parse(decoded);
      if (parsed?.type === 'chat' && parsed?.text) {
        const now = new Date();
        const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        const rawText = String(parsed.text);
        const safeText = isChatMessageBlocked(rawText) ? '[Qadağan olunmuş məzmun bloklandı]' : rawText;
        setChatMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}_${Math.random()}`,
            sender: msg.from?.name || parsed.sender || 'İştirakçı',
            text: safeText,
            time,
          },
        ]);
        if (!chatOpen) {
          setUnreadChat((c) => c + 1);
        }
      }
    } catch {}
  });

  const handleSendChat = useCallback(() => {
    const txt = chatInput.trim();
    if (!txt || isStealth) return;
    if (isChatMessageBlocked(txt)) {
      Alert.alert('Moderasiya', 'Mesajınızda qadağan olunmuş və ya qeyri-etik ifadə aşkarlandı. Göndərilmədi.');
      meetApiCall(session.code, '/report-violation', session.nativeAuth, 'POST', { message: txt }).catch(() => {});
      return;
    }
    setChatInput('');
    const payload = new TextEncoder().encode(
      JSON.stringify({ type: 'chat', text: txt, sender: session.userName })
    );
    sendDataMessage(payload, { reliable: true }).catch(() => {});
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setChatMessages((prev) => [
      ...prev,
      { id: `${Date.now()}_me`, sender: `${session.userName} (Siz)`, text: txt, time },
    ]);
  }, [chatInput, isStealth, sendDataMessage, session.userName]);

  useEffect(() => {
    const t = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  // Poll pending join requests (Host only)
  useEffect(() => {
    if (!session.isHost) return;
    let alive = true;
    const poll = async () => {
      try {
        const data = await meetApiCall(session.code, '/pending', session.nativeAuth, 'GET');
        if (alive && data?.ok) {
          setPendingReqs(Array.isArray(data.requests) ? data.requests : []);
          if (typeof data.require_approval === 'boolean') {
            setRequireApproval(data.require_approval);
          }
        }
      } catch {
        // ignore transient errors
      }
    };
    poll();
    const timer = setInterval(poll, 2800);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [session.isHost, session.code, session.nativeAuth]);

  const toggleMic = useCallback(async () => {
    if (!localParticipant) return;
    const next = !micOn;
    Haptics.selectionAsync().catch(() => {});
    try {
      await localParticipant.setMicrophoneEnabled(next);
      setMicOn(next);
    } catch {
      Alert.alert('Mikrofon', 'Mikrofona icazə verilmədi.');
    }
  }, [localParticipant, micOn]);

  const toggleCam = useCallback(async () => {
    if (!localParticipant) return;
    const next = !camOn;
    Haptics.selectionAsync().catch(() => {});
    try {
      await localParticipant.setCameraEnabled(next);
      setCamOn(next);
    } catch {
      Alert.alert('Kamera', 'Kameraya icazə verilmədi.');
    }
  }, [localParticipant, camOn]);

  const switchCamera = useCallback(async () => {
    if (!localParticipant) return;
    Haptics.selectionAsync().catch(() => {});
    try {
      const pub = localParticipant.getTrackPublication(Track.Source.Camera);
      const mediaTrack = pub?.track?.mediaStreamTrack as { _switchCamera?: () => void } | undefined;
      if (mediaTrack && typeof mediaTrack._switchCamera === 'function') {
        mediaTrack._switchCamera();
        setIsBackCam((v) => !v);
      } else {
        const nextMode = isBackCam ? 'user' : 'environment';
        await (pub?.track as any)?.restartTrack?.({ facingMode: nextMode });
        setIsBackCam(!isBackCam);
      }
    } catch {
      // ignore if single camera
    }
  }, [localParticipant, isBackCam]);

  const handleShareLink = useCallback(() => {
    Share.share({
      message: `${session.title} — İdrak Meet görüşünə qoşulun:\n${session.shareUrl}`,
      url: session.shareUrl,
    }).catch(() => {});
  }, [session.title, session.shareUrl]);

  const handleTriggerPiP = useCallback(() => {
    if (Platform.OS === 'ios' && pipVideoRef.current) {
      try {
        startIOSPIP(pipVideoRef);
      } catch {
        // ignore if unsupported
      }
      return;
    }
    if (Platform.OS === 'android') {
      try {
        NativeModules.IdrakPiP?.enterPiP?.();
      } catch {
        // ignore
      }
    }
  }, []);

  const handleToggleApproval = useCallback(async () => {
    try {
      const res = await meetApiCall(session.code, '/toggle-approval', session.nativeAuth, 'POST', {
        require_approval: !requireApproval,
      });
      if (res?.ok) {
        setRequireApproval(!!res.require_approval);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      }
    } catch {}
  }, [session.code, session.nativeAuth, requireApproval]);

  const handleDecideRequest = useCallback(
    async (reqId: number, action: 'approve' | 'reject') => {
      try {
        await meetApiCall(session.code, `/requests/${reqId}/decide`, session.nativeAuth, 'POST', {
          action,
        });
        setPendingReqs((prev) => prev.filter((r) => r.id !== reqId));
      } catch {}
    },
    [session.code, session.nativeAuth]
  );

  const handleHostMute = useCallback(
    async (identity: string, type: 'AUDIO' | 'VIDEO' | 'ALL_AUDIO') => {
      try {
        await meetApiCall(session.code, '/mute', session.nativeAuth, 'POST', { identity, type });
        Haptics.selectionAsync().catch(() => {});
      } catch {}
    },
    [session.code, session.nativeAuth]
  );

  const handleHostKick = useCallback(
    (identity: string, name: string) => {
      Alert.alert('Otaqdan at', `${name} adlı iştirakçını görüşdən çıxarmaq istəyirsiniz?`, [
        { text: 'Ləğv et', style: 'cancel' },
        {
          text: 'Çıxar',
          style: 'destructive',
          onPress: async () => {
            try {
              await meetApiCall(session.code, '/kick', session.nativeAuth, 'POST', { identity, name });
            } catch {}
          },
        },
      ]);
    },
    [session.code, session.nativeAuth]
  );

  const handleHostEnd = useCallback(() => {
    Alert.alert('Görüşü bitir', 'Görüş hamı üçün bitiriləcək və dəvət linki ləğv ediləcək. Davam edək?', [
      { text: 'Ləğv et', style: 'cancel' },
      {
        text: 'Bitir',
        style: 'destructive',
        onPress: async () => {
          try {
            await meetApiCall(session.code, '/end', session.nativeAuth, 'POST');
          } catch {}
          onLeave();
        },
      },
    ]);
  }, [session.code, session.nativeAuth, onLeave]);

  const cycleZoom = useCallback(() => {
    setZoomScale((prev) => (prev >= 2.5 ? 1 : Number((prev + 0.5).toFixed(1))));
  }, []);

  const mm = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
  const ss = String(elapsedSec % 60).padStart(2, '0');

  // Identify primary remote track for automatic iOS PiP + FaceTime layout
  const remoteTracks = tracks.filter(
    (t) => t.participant.identity !== localParticipant?.identity
  );
  const localCamTrack = tracks.find(
    (t) =>
      t.participant.identity === localParticipant?.identity &&
      t.source === Track.Source.Camera
  );
  const primaryRemoteTrack =
    remoteTracks.find((t) => t.source === Track.Source.ScreenShare) || remoteTracks[0];

  const isTwoPersonPiP = remoteTracks.length === 1 && !spotlightKey;

  const renderTrackTile = (
    trackRef: (typeof tracks)[number],
    style: object,
    enablePip: boolean,
    isLocalMini = false
  ) => {
    const key = `${trackRef.participant.identity}_${trackRef.source}`;
    const isLocal = trackRef.participant.identity === localParticipant?.identity;
    const isScreen = trackRef.source === Track.Source.ScreenShare;
    const hasVideo = isTrackReference(trackRef) && !!trackRef.publication?.track && !trackRef.publication?.isMuted;
    const dims = isTrackReference(trackRef) ? trackRef.publication?.dimensions : undefined;
    const isLandscapeRemote = !isLocal && !isScreen && !!dims && dims.width > dims.height * 1.15;
    const name = (trackRef.participant.name || trackRef.participant.identity) + (isLocal ? ' (Siz)' : '');
    const initial = (trackRef.participant.name || 'İ').trim().charAt(0).toUpperCase();
    const isSpot = spotlightKey === key;

    return (
      <TouchableOpacity
        key={key}
        activeOpacity={0.95}
        onPress={() => {
          if (!isLocalMini) {
            setSpotlightKey((cur) => (cur === key ? null : key));
            setZoomScale(1);
          }
        }}
        style={[
          styles.tile,
          style,
          trackRef.participant.isSpeaking && styles.tileSpeaking,
        ]}>
        {hasVideo && isTrackReference(trackRef) ? (
          <View
            style={[
              StyleSheet.absoluteFill,
              isSpot && zoomScale > 1 ? { transform: [{ scale: zoomScale }] } : null,
            ]}>
            <VideoTrack
              ref={enablePip ? pipVideoRef : undefined}
              trackRef={trackRef}
              style={StyleSheet.absoluteFill}
              objectFit={isScreen || isLandscapeRemote ? 'contain' : 'cover'}
              mirror={isLocal && !isScreen && !isBackCam}
              zOrder={isLocalMini ? 1 : 0}
              iosPIP={
                enablePip && Platform.OS === 'ios'
                  ? {
                      enabled: true,
                      startAutomatically: true,
                      preferredSize: { width: 9, height: 16 },
                    }
                  : undefined
              }
            />
          </View>
        ) : (
          <View style={[styles.avatarCircle, isLocalMini && styles.avatarCircleMini]}>
            <Text style={[styles.avatarText, isLocalMini && { fontSize: 18 }]}>{initial}</Text>
          </View>
        )}

        {isSpot && hasVideo && (
          <TouchableOpacity style={styles.zoomBadge} onPress={cycleZoom}>
            <Ionicons name="search" size={14} color="#fff" />
            <Text style={styles.zoomBadgeText}>{zoomScale.toFixed(1)}x</Text>
          </TouchableOpacity>
        )}

        <View style={styles.tileNameBar}>
          <Text style={styles.tileNameText} numberOfLines={1}>
            {name}
          </Text>
          {!trackRef.participant.isMicrophoneEnabled && (
            <Ionicons name="mic-off" size={12} color="#ed4245" />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  // Compact WhatsApp-style floating mini window (in-app) OR clean full-bleed OS PiP window
  const featuredTrack = primaryRemoteTrack || localCamTrack || tracks[0];
  if (isInOsPiP) {
    return (
      <View style={{ flex: 1, backgroundColor: '#070a12' }}>
        {featuredTrack ? renderTrackTile(featuredTrack, { flex: 1, borderRadius: 0 }, true, true) : null}
      </View>
    );
  }

  if (isMinimized) {
    return (
      <TouchableOpacity
        activeOpacity={0.94}
        onPress={onToggleMinimize}
        style={styles.miniBubbleInner}>
        {featuredTrack ? (
          renderTrackTile(featuredTrack, { flex: 1, borderRadius: 18 }, true, true)
        ) : (
          <View style={styles.miniBubbleFallback}>
            <View style={styles.liveDot} />
            <Text style={styles.miniBubbleTitle} numberOfLines={1}>
              {session.title}
            </Text>
          </View>
        )}
        <View style={styles.miniBubbleTopBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.miniBubbleTime}>
            {mm}:{ss}
          </Text>
        </View>
        <View style={styles.miniBubbleActions}>
          <TouchableOpacity
            style={styles.miniExpandBtn}
            onPress={onToggleMinimize}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name="expand-outline" size={14} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.miniHangupBtn}
            onPress={onLeave}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name="call" size={13} color="#fff" style={{ transform: [{ rotate: '135deg' }] }} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={styles.roomContainer} edges={['top', 'bottom']}>
      {/* Top Header */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={[styles.topIconBtn, { marginRight: 8 }]}
          onPress={onToggleMinimize}>
          <Ionicons name="chevron-down" size={20} color="#fff" />
        </TouchableOpacity>
        <View style={{ flex: 1, minWidth: 0 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <View style={styles.liveDot} />
            <Text style={styles.topTitle} numberOfLines={1}>
              {session.title}
            </Text>
          </View>
          <Text style={styles.topSub}>
            {mm}:{ss} • {participants.length} iştirakçı • {session.code}
          </Text>
        </View>

        <View style={styles.topActions}>
          {(Platform.OS === 'android' || (Platform.OS === 'ios' && primaryRemoteTrack)) && (
            <TouchableOpacity style={styles.topIconBtn} onPress={handleTriggerPiP}>
              <Ionicons name="albums-outline" size={18} color="#fff" />
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.topIconBtn} onPress={handleShareLink}>
            <Ionicons name="share-outline" size={18} color="#fff" />
          </TouchableOpacity>
          {session.isHost && (
            <>
              <TouchableOpacity
                style={[styles.topIconBtn, requireApproval && styles.topIconBtnLock]}
                onPress={handleToggleApproval}>
                <Ionicons
                  name={requireApproval ? 'lock-closed' : 'lock-open'}
                  size={17}
                  color={requireApproval ? '#fde68a' : '#fff'}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.topIconBtn, styles.topIconBtnDanger]}
                onPress={handleHostEnd}>
                <Ionicons name="power" size={18} color="#fca5a5" />
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>

      {/* Host Floating Join Request Banner */}
      {session.isHost && pendingReqs.length > 0 && (
        <View style={styles.joinReqBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.joinReqTitle} numberOfLines={1}>
              {pendingReqs[0].user_name} qoşulmaq istəyir
            </Text>
            <Text style={styles.joinReqSub}>
              {pendingReqs[0].user_role || 'İştirakçı'}
              {pendingReqs.length > 1 ? ` (+${pendingReqs.length - 1} nəfər)` : ''}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.acceptBtn}
            onPress={() => handleDecideRequest(pendingReqs[0].id, 'approve')}>
            <Ionicons name="checkmark" size={18} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.rejectBtn}
            onPress={() => handleDecideRequest(pendingReqs[0].id, 'reject')}>
            <Ionicons name="close" size={18} color="#fca5a5" />
          </TouchableOpacity>
        </View>
      )}

      {/* Video Stage */}
      <View style={styles.stage}>
        {spotlightKey ? (
          (() => {
            const spot = tracks.find(
              (t) => `${t.participant.identity}_${t.source}` === spotlightKey
            );
            return spot ? (
              <View style={{ flex: 1 }}>
                {renderTrackTile(spot, { flex: 1 }, true)}
              </View>
            ) : null;
          })()
        ) : isTwoPersonPiP && primaryRemoteTrack ? (
          <View style={{ flex: 1, position: 'relative' }}>
            {renderTrackTile(primaryRemoteTrack, { flex: 1 }, true)}
            {localCamTrack && renderTrackTile(localCamTrack, styles.localPipTile, false, true)}
          </View>
        ) : tracks.length <= 1 ? (
          <View style={{ flex: 1 }}>
            {tracks[0] && renderTrackTile(tracks[0], { flex: 1 }, true)}
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.gridWrap}>
            {tracks.map((tr, idx) =>
              renderTrackTile(tr, styles.gridTile, idx === 0 && tr === primaryRemoteTrack)
            )}
          </ScrollView>
        )}
      </View>

      {/* Bottom Floating Glassmorphic Discord Dock */}
      <View style={styles.dockWrap}>
        <View style={styles.dock}>
          {!isStealth && (
            <>
              <TouchableOpacity
                style={[styles.dockBtn, !micOn && styles.dockBtnOff]}
                onPress={toggleMic}>
                <Ionicons name={micOn ? 'mic' : 'mic-off'} size={21} color="#fff" />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.dockBtn, !camOn && styles.dockBtnOff]}
                onPress={toggleCam}>
                <Ionicons name={camOn ? 'videocam' : 'videocam-off'} size={21} color="#fff" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.dockBtn} onPress={switchCamera}>
                <Ionicons name="camera-reverse" size={21} color="#fff" />
              </TouchableOpacity>
            </>
          )}

          <TouchableOpacity style={styles.dockBtn} onPress={() => setParticipantsOpen(true)}>
            <Ionicons name="people" size={21} color="#fff" />
            {pendingReqs.length > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{pendingReqs.length}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dockBtn}
            onPress={() => {
              setUnreadChat(0);
              setChatOpen(true);
            }}>
            <Ionicons name="chatbubble-ellipses" size={20} color="#fff" />
            {unreadChat > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{unreadChat}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.leaveBtn} onPress={onLeave}>
            <Ionicons name="call" size={19} color="#fff" style={{ transform: [{ rotate: '135deg' }] }} />
            <Text style={styles.leaveText}>Ayrıl</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Live Chat Bottom Sheet */}
      <Modal
        visible={chatOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setChatOpen(false)}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.sheetBackdrop}>
          <View style={styles.sheetCard}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Ionicons name="chatbubble-ellipses" size={19} color="#818cf8" />
                <Text style={styles.sheetTitle}>Canlı Chat</Text>
              </View>
              <TouchableOpacity style={styles.sheetCloseBtn} onPress={() => setChatOpen(false)}>
                <Ionicons name="close" size={20} color="#cbd5e1" />
              </TouchableOpacity>
            </View>
            <ScrollView style={{ maxHeight: 340, marginBottom: 12 }}>
              {chatMessages.length === 0 ? (
                <Text style={{ color: '#64748b', textAlign: 'center', paddingVertical: 32, fontSize: 13 }}>
                  Hələ mesaj yoxdur. İlk mesajı siz yazın.
                </Text>
              ) : (
                chatMessages.map((m) => {
                  const isMine = m.id.endsWith('_me');
                  return (
                    <View
                      key={m.id}
                      style={[styles.chatBubble, isMine && styles.chatBubbleMine]}>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                        <Text style={{ color: isMine ? '#c7d2fe' : '#93c5fd', fontSize: 11.5, fontWeight: '700' }}>{m.sender}</Text>
                        <Text style={{ color: '#64748b', fontSize: 10.5 }}>{m.time}</Text>
                      </View>
                      <Text style={{ color: '#f8fafc', fontSize: 13.5, lineHeight: 19 }}>{m.text}</Text>
                    </View>
                  );
                })
              )}
            </ScrollView>
            {!isStealth && (
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TextInput
                  value={chatInput}
                  onChangeText={setChatInput}
                  placeholder="Mesaj yazın..."
                  placeholderTextColor="#64748b"
                  style={styles.chatInputField}
                  onSubmitEditing={handleSendChat}
                />
                <TouchableOpacity style={styles.chatSendBtn} onPress={handleSendChat}>
                  <Ionicons name="send" size={18} color="#fff" />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Participants & Host Control Bottom Sheet */}
      <Modal
        visible={participantsOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setParticipantsOpen(false)}>
        <View style={styles.sheetBackdrop}>
          <View style={styles.sheetCard}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Ionicons name="people" size={19} color="#818cf8" />
                <Text style={styles.sheetTitle}>İştirakçılar ({participants.length})</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                {session.isHost && (
                  <TouchableOpacity
                    style={styles.muteAllPill}
                    onPress={() => handleHostMute('', 'ALL_AUDIO')}>
                    <Ionicons name="mic-off" size={14} color="#fca5a5" />
                    <Text style={{ color: '#fecaca', fontSize: 12, fontWeight: '700' }}>Hamını susdur</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity style={styles.sheetCloseBtn} onPress={() => setParticipantsOpen(false)}>
                  <Ionicons name="close" size={20} color="#cbd5e1" />
                </TouchableOpacity>
              </View>
            </View>

            <ScrollView style={{ maxHeight: 420 }}>
              {session.isHost && pendingReqs.length > 0 && (
                <View style={{ marginBottom: 14 }}>
                  <Text style={styles.sectionLabel}>GÖZLƏYƏN İSTƏKLƏR</Text>
                  {pendingReqs.map((r) => (
                    <View key={r.id} style={styles.pRow}>
                      <Text style={styles.pName} numberOfLines={1}>
                        {r.user_name} ({r.user_role || 'İştirakçı'})
                      </Text>
                      <View style={{ flexDirection: 'row', gap: 8 }}>
                        <TouchableOpacity
                          style={styles.acceptBtn}
                          onPress={() => handleDecideRequest(r.id, 'approve')}>
                          <Ionicons name="checkmark" size={16} color="#fff" />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.rejectBtn}
                          onPress={() => handleDecideRequest(r.id, 'reject')}>
                          <Ionicons name="close" size={16} color="#fca5a5" />
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}
                </View>
              )}

              <Text style={styles.sectionLabel}>OTAQDAKILAR</Text>
              {participants.map((p) => {
                const isMe = p.identity === localParticipant?.identity;
                const pName = (p.name || p.identity) + (isMe ? ' (Siz)' : '');
                return (
                  <View key={p.identity} style={styles.pRow}>
                    <Text style={styles.pName} numberOfLines={1}>
                      {pName}
                    </Text>
                    {session.isHost && !isMe && (
                      <View style={{ flexDirection: 'row', gap: 6 }}>
                        <TouchableOpacity
                          style={styles.miniActBtn}
                          onPress={() => handleHostMute(p.identity, 'AUDIO')}>
                          <Ionicons name="mic-off" size={15} color="#fff" />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.miniActBtn}
                          onPress={() => handleHostMute(p.identity, 'VIDEO')}>
                          <Ionicons name="videocam-off" size={15} color="#fff" />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={[styles.miniActBtn, { backgroundColor: 'rgba(237,66,69,0.3)' }]}
                          onPress={() => handleHostKick(p.identity, pName)}>
                          <Ionicons name="person-remove" size={15} color="#fca5a5" />
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

export function NativeMeetOverlay() {
  const { activeNativeMeet, closeNativeMeet } = usePortal();
  const [phase, setPhase] = useState<'prejoin' | 'waiting' | 'connected' | 'blocked'>('prejoin');
  const [statusMsg, setStatusMsg] = useState('');
  const [lkToken, setLkToken] = useState('');
  const [lkUrl, setLkUrl] = useState('');
  const [preMic, setPreMic] = useState(true);
  const [preCam, setPreCam] = useState(true);
  const [stealthActive, setStealthActive] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isInOsPiP, setIsInOsPiP] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const sub = DeviceEventEmitter.addListener('IdrakPiPChanged', (inPiP: boolean) => {
      setIsInOsPiP(!!inPiP);
      if (inPiP) setIsMinimized(false);
    });
    return () => sub.remove();
  }, []);

  useEffect(() => {
    const active = Boolean(activeNativeMeet && phase === 'connected' && lkToken);
    if (Platform.OS === 'android') {
      try {
        NativeModules.IdrakPiP?.setMeetActive?.(active);
      } catch {
        // ignore
      }
    }
    return () => {
      if (Platform.OS === 'android') {
        try {
          NativeModules.IdrakPiP?.setMeetActive?.(false);
        } catch {
          // ignore
        }
      }
    };
  }, [activeNativeMeet, phase, lkToken]);

  useEffect(() => {
    setTermsAccepted(!!activeNativeMeet?.termsAccepted || !!activeNativeMeet?.isSuper);
  }, [activeNativeMeet]);

  useEffect(() => {
    if (!activeNativeMeet) {
      setPhase('prejoin');
      setLkToken('');
      setStatusMsg('');
      setStealthActive(false);
      if (pollRef.current) clearInterval(pollRef.current);
      AudioSession.stopAudioSession().catch(() => {});
      ScreenOrientation?.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP).catch(() => {});
      return;
    }
    ensureLiveKitGlobals();
    AudioSession.configureAudio({
      ios: { defaultOutput: 'speaker' },
    }).catch(() => {});
    AudioSession.startAudioSession().catch(() => {});
    ScreenOrientation?.unlockAsync().catch(() => {});
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
      AudioSession.stopAudioSession().catch(() => {});
      ScreenOrientation?.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP).catch(() => {});
    };
  }, [activeNativeMeet]);

  const checkJoin = useCallback(
    async (stealthMode = false) => {
      if (!activeNativeMeet) return;
      try {
        const useStealth = !!stealthMode && !!activeNativeMeet.isSuper;
        if (!useStealth && !termsAccepted) {
          Alert.alert('İstifadə Şərtləri', 'Görüşə qoşulmaq üçün İstifadə Şərtləri və Davranış Qaydalarını qəbul etməlisiniz.');
          return;
        }
        const res = await meetApiCall(
          activeNativeMeet.code,
          '/join',
          activeNativeMeet.nativeAuth,
          'POST',
          useStealth ? { stealth: true } : { terms_accepted: true }
        );
        if (res?.status === 'approved' && res?.token) {
          if (pollRef.current) clearInterval(pollRef.current);
          setStealthActive(!!res.is_stealth);
          setLkToken(res.token);
          setLkUrl(res.ws_url || activeNativeMeet.wsUrl);
          setPhase('connected');
          return;
        }
        if (res?.status === 'pending') {
          setPhase('waiting');
          setStatusMsg(res.message || 'Otaq sahibinin təsdiqi gözlənilir...');
          if (!pollRef.current) {
            pollRef.current = setInterval(() => checkJoin(false), 2400);
          }
          return;
        }
        if (pollRef.current) clearInterval(pollRef.current);
        setStatusMsg(res?.message || 'Görüşə qoşulmaq mümkün olmadı.');
        setPhase('blocked');
      } catch {
        setStatusMsg('Serverlə əlaqə xətası baş verdi.');
        setPhase('blocked');
      }
    },
    [activeNativeMeet]
  );

  useEffect(() => {
    if (activeNativeMeet?.isStealth && activeNativeMeet?.isSuper && phase === 'prejoin') {
      checkJoin(true);
    }
  }, [activeNativeMeet, phase, checkJoin]);

  if (!activeNativeMeet) return null;

  const showMiniOverlay = phase === 'connected' && lkToken && isMinimized && !isInOsPiP;

  return (
    <View
      style={showMiniOverlay ? styles.minimizedOverlay : styles.fullscreenOverlay}
      pointerEvents="box-none">
      {phase === 'connected' && lkToken ? (
        <LiveKitRoom
          serverUrl={lkUrl}
          token={lkToken}
          connect={true}
          audio={!stealthActive && preMic}
          video={!stealthActive && preCam}
          onDisconnected={() => {
            setIsMinimized(false);
            setIsInOsPiP(false);
            closeNativeMeet();
          }}>
          <ActiveRoomStage
            session={activeNativeMeet}
            initialMic={stealthActive ? false : preMic}
            initialCam={stealthActive ? false : preCam}
            isStealth={stealthActive}
            isMinimized={isMinimized}
            isInOsPiP={isInOsPiP}
            onToggleMinimize={() => {
              Haptics.selectionAsync().catch(() => {});
              setIsMinimized((v) => !v);
            }}
            onLeave={() => {
              setIsMinimized(false);
              setIsInOsPiP(false);
              closeNativeMeet();
            }}
          />
        </LiveKitRoom>
      ) : (
        <SafeAreaView style={styles.prejoinWrap}>
          <View style={styles.prejoinCard}>
            <View style={styles.brandBadge}>
              <View style={styles.liveDot} />
              <Text style={styles.brandText}>İdrak Meet • HD</Text>
            </View>
            <Text style={styles.prejoinTitle}>{activeNativeMeet.title}</Text>
            <Text style={styles.prejoinSub}>
              Otaq sahibi: {activeNativeMeet.hostName} • {activeNativeMeet.code}
            </Text>

            {phase === 'waiting' ? (
              <View style={{ alignItems: 'center', marginVertical: 28 }}>
                <ActivityIndicator size="large" color="#5865f2" />
                <Text style={styles.statusText}>{statusMsg}</Text>
              </View>
            ) : phase === 'blocked' ? (
              <View style={{ alignItems: 'center', marginVertical: 24 }}>
                <Ionicons name="close-circle" size={48} color="#ed4245" />
                <Text style={styles.statusText}>{statusMsg}</Text>
              </View>
            ) : (
              <>
                <View style={styles.prePreviewStage}>
                  <View style={styles.preAvatarHalo}>
                    <View style={styles.preAvatarCircle}>
                      <Text style={styles.preAvatarInitial}>
                        {(activeNativeMeet.userName || 'İ').trim().charAt(0).toUpperCase()}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.preUserName} numberOfLines={1}>
                    {activeNativeMeet.userName}
                  </Text>
                  <View style={styles.preStatusPills}>
                    <View style={[styles.preStatusPill, !preMic && styles.preStatusPillOff]}>
                      <Ionicons name={preMic ? 'mic' : 'mic-off'} size={12} color={preMic ? '#86efac' : '#fca5a5'} />
                      <Text style={[styles.preStatusPillText, !preMic && { color: '#fca5a5' }]}>
                        {preMic ? 'Mikrofon açıq' : 'Səssiz'}
                      </Text>
                    </View>
                    <View style={[styles.preStatusPill, !preCam && styles.preStatusPillOff]}>
                      <Ionicons name={preCam ? 'videocam' : 'videocam-off'} size={12} color={preCam ? '#86efac' : '#fca5a5'} />
                      <Text style={[styles.preStatusPillText, !preCam && { color: '#fca5a5' }]}>
                        {preCam ? 'Kamera açıq' : 'Kamera bağlı'}
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={styles.preToggleRow}>
                  <TouchableOpacity
                    style={[styles.preToggleItem, !preMic && styles.preToggleItemOff]}
                    onPress={() => {
                      Haptics.selectionAsync().catch(() => {});
                      setPreMic((v) => !v);
                    }}>
                    <Ionicons name={preMic ? 'mic' : 'mic-off'} size={22} color="#fff" />
                    <Text style={styles.preToggleLabel}>Mikrofon</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.preToggleItem, !preCam && styles.preToggleItemOff]}
                    onPress={() => {
                      Haptics.selectionAsync().catch(() => {});
                      setPreCam((v) => !v);
                    }}>
                    <Ionicons name={preCam ? 'videocam' : 'videocam-off'} size={22} color="#fff" />
                    <Text style={styles.preToggleLabel}>Kamera</Text>
                  </TouchableOpacity>
                </View>

                {!activeNativeMeet.termsAccepted && !activeNativeMeet.isSuper && (
                  <View style={{ width: '100%', backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 11, marginBottom: 14 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                      <TouchableOpacity onPress={() => setTermsAccepted((v) => !v)}>
                        <Ionicons
                          name={termsAccepted ? 'checkbox' : 'square-outline'}
                          size={22}
                          color={termsAccepted ? '#6366f1' : '#94a3b8'}
                        />
                      </TouchableOpacity>
                      <Text style={{ flex: 1, color: '#cbd5e1', fontSize: 12.5, lineHeight: 18 }}>
                        İdrak Meet{' '}
                        <Text
                          onPress={() => setTermsModalOpen(true)}
                          style={{ color: '#818cf8', fontWeight: '700', textDecorationLine: 'underline' }}>
                          İstifadə Şərtləri və Davranış Qaydalarını
                        </Text>{' '}
                        oxudum və qəbul edirəm.
                      </Text>
                    </View>
                  </View>
                )}

                <TouchableOpacity style={styles.joinCta} onPress={() => checkJoin(false)}>
                  <Ionicons name="videocam" size={20} color="#fff" />
                  <Text style={styles.joinCtaText}>
                    {activeNativeMeet.isHost ? 'Otağa Daxil Ol (Host)' : 'Görüşə Qoşul'}
                  </Text>
                </TouchableOpacity>

                {activeNativeMeet.isSuper && (
                  <TouchableOpacity
                    style={[styles.joinCta, { marginTop: 10, backgroundColor: '#312e81', borderWidth: 1, borderColor: 'rgba(165,180,252,0.4)' }]}
                    onPress={() => checkJoin(true)}>
                    <Ionicons name="eye-off" size={19} color="#e0e7ff" />
                    <Text style={styles.joinCtaText}>Gizli Qoşul (Tam Görünməz)</Text>
                  </TouchableOpacity>
                )}
              </>
            )}

            <TouchableOpacity style={styles.cancelBtn} onPress={closeNativeMeet}>
              <Text style={styles.cancelBtnText}>Geri qayıt</Text>
            </TouchableOpacity>
          </View>

          <Modal
            visible={termsModalOpen}
            transparent
            animationType="slide"
            onRequestClose={() => setTermsModalOpen(false)}>
            <View style={styles.sheetBackdrop}>
              <View style={styles.sheetCard}>
                <View style={styles.sheetHandle} />
                <View style={styles.sheetHeader}>
                  <Text style={styles.sheetTitle}>İstifadə Şərtləri və Qaydalar</Text>
                  <TouchableOpacity style={styles.sheetCloseBtn} onPress={() => setTermsModalOpen(false)}>
                    <Ionicons name="close" size={20} color="#cbd5e1" />
                  </TouchableOpacity>
                </View>
                <ScrollView style={{ maxHeight: 380, marginBottom: 14 }}>
                  <Text style={{ color: '#cbd5e1', fontSize: 13, lineHeight: 20 }}>
                    {'İdrak Liseyi tərəfindən təqdim olunan İdrak Meet platformasından istifadə etməklə aşağıdakı şərtləri qəbul etmiş sayılırsınız:\n\n'}
                    {'1. Şəxsi Məsuliyyət: Görüş zamanı paylaşdığınız səs, görüntü, ekran görüntüsü və yazılı mesajlara görə yalnız siz şəxsən hüquqi və mənəvi məsuliyyət daşıyırsınız.\n\n'}
                    {'2. Qadağan Olunmuş Davranışlar: Söyüş, təhqir, böhtan, qeyri-etik davranışlar; Azərbaycan Respublikasının Konstitusiyasına, qanunvericiliyinə, dövlət rəmzlərinə və dövlət rəhbərliyinə zidd çıxışlar və materiallar; milli/dini ədavət və ya zorakılıq təbliği; tədris prosesinin pozulması qəti qadağandır.\n\n'}
                    {'3. Məxfilik: Şagird və müəllimlərin icazəsi olmadan ekran çəkilişi aparmaq və paylaşmaq qadağandır.\n\n'}
                    {'4. Audit Qeydiyyatı: Təhlükəsizlik məqsədilə giriş məlumatları (ad, IP, cihaz, vaxt) sistemdə qeydə alınır və qanun pozuntusu halında rəhbərliyə və ya səlahiyyətli orqanlara təqdim oluna bilər.'}
                  </Text>
                </ScrollView>
                <TouchableOpacity
                  style={styles.joinCta}
                  onPress={() => {
                    setTermsAccepted(true);
                    setTermsModalOpen(false);
                  }}>
                  <Ionicons name="checkmark-circle" size={19} color="#fff" />
                  <Text style={styles.joinCtaText}>Oxudum və Qəbul Edirəm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </SafeAreaView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fullscreenOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#070a12',
    zIndex: 9999,
  },
  minimizedOverlay: {
    position: 'absolute',
    top: 72,
    right: 14,
    width: 138,
    height: 202,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#0b1020',
    borderWidth: 2,
    borderColor: 'rgba(96,165,250,0.65)',
    zIndex: 9999,
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 18,
  },
  miniBubbleInner: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#0b1020',
  },
  miniBubbleFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    gap: 6,
  },
  miniBubbleTitle: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  miniBubbleTopBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(7,10,18,0.75)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  miniBubbleTime: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
  },
  miniBubbleActions: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    right: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  miniExpandBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(15,23,42,0.78)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniHangupBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ed4245',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roomContainer: {
    flex: 1,
    backgroundColor: '#070a12',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 10,
    marginTop: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: 'rgba(16, 22, 38, 0.92)',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.09)',
    gap: 10,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22c55e',
  },
  topTitle: {
    color: '#f8fafc',
    fontSize: 15,
    fontWeight: '700',
    flexShrink: 1,
  },
  topSub: {
    color: '#94a3b8',
    fontSize: 11.5,
    marginTop: 2,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  topIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topIconBtnLock: {
    backgroundColor: 'rgba(245,158,11,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.45)',
  },
  topIconBtnDanger: {
    backgroundColor: 'rgba(239,68,68,0.2)',
    borderColor: 'rgba(239,68,68,0.38)',
  },
  joinReqBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 12,
    marginTop: 8,
    padding: 12,
    borderRadius: 16,
    backgroundColor: '#131a2e',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.48)',
  },
  joinReqTitle: {
    color: '#fff',
    fontSize: 13.5,
    fontWeight: '700',
  },
  joinReqSub: {
    color: '#94a3b8',
    fontSize: 11.5,
  },
  acceptBtn: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: '#22c55e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rejectBtn: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: 'rgba(239,68,68,0.22)',
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stage: {
    flex: 1,
    padding: 10,
  },
  gridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  gridTile: {
    width: '48.5%',
    aspectRatio: 3 / 4,
  },
  tile: {
    backgroundColor: '#101627',
    borderRadius: 22,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  tileSpeaking: {
    borderColor: '#22c55e',
    borderWidth: 2,
  },
  localPipTile: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 110,
    height: 156,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.32)',
    zIndex: 10,
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 14,
    elevation: 10,
  },
  avatarCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#4f46e5',
    borderWidth: 3,
    borderColor: 'rgba(129,140,248,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCircleMini: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
  },
  avatarText: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
  },
  tileNameBar: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(7,10,18,0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    maxWidth: '85%',
  },
  tileNameText: {
    color: '#f8fafc',
    fontSize: 12,
    fontWeight: '600',
  },
  zoomBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(15,23,42,0.82)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  zoomBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  dockWrap: {
    paddingHorizontal: 12,
    paddingBottom: 10,
    paddingTop: 4,
    backgroundColor: '#070a12',
  },
  dock: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#11182b',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 12,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignSelf: 'center',
    marginBottom: 14,
  },
  sheetCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatBubble: {
    backgroundColor: '#172036',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    padding: 11,
    marginBottom: 8,
  },
  chatBubbleMine: {
    backgroundColor: 'rgba(99,102,241,0.22)',
    borderColor: 'rgba(129,140,248,0.35)',
  },
  chatInputField: {
    flex: 1,
    backgroundColor: '#172036',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    color: '#fff',
    fontSize: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  chatSendBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#6366f1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dockBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dockBtnOff: {
    backgroundColor: '#ef4444',
    borderColor: 'rgba(252,165,165,0.35)',
  },
  leaveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 48,
    paddingHorizontal: 18,
    borderRadius: 24,
    backgroundColor: '#ef4444',
  },
  leaveText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  badge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  sheetBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(3,6,14,0.72)',
    justifyContent: 'flex-end',
  },
  sheetCard: {
    backgroundColor: '#0f1526',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    borderTopWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    padding: 18,
    paddingTop: 12,
    paddingBottom: 32,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sheetTitle: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
  muteAllPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(239,68,68,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.35)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  sectionLabel: {
    color: '#94a3b8',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
    marginBottom: 8,
  },
  pRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#161e33',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    padding: 12,
    borderRadius: 14,
    marginBottom: 8,
    gap: 8,
  },
  pName: {
    color: '#f8fafc',
    fontSize: 13.5,
    fontWeight: '600',
    flex: 1,
  },
  miniActBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.09)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  prejoinWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    backgroundColor: '#070a12',
  },
  prejoinCard: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#101628',
    borderRadius: 28,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    shadowColor: '#000',
    shadowOpacity: 0.55,
    shadowRadius: 28,
    elevation: 16,
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(99,102,241,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(129,140,248,0.35)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 14,
  },
  brandText: {
    color: '#e0e7ff',
    fontWeight: '700',
    fontSize: 12.5,
  },
  prejoinTitle: {
    color: '#fff',
    fontSize: 21,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 5,
  },
  prejoinSub: {
    color: '#94a3b8',
    fontSize: 12.5,
    textAlign: 'center',
    marginBottom: 16,
  },
  prePreviewStage: {
    width: '100%',
    backgroundColor: '#090d18',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  preAvatarHalo: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(99,102,241,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  preAvatarCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#6366f1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  preAvatarInitial: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
  },
  preUserName: {
    color: '#f8fafc',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 10,
  },
  preStatusPills: {
    flexDirection: 'row',
    gap: 8,
  },
  preStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(34,197,94,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.3)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  preStatusPillOff: {
    backgroundColor: 'rgba(239,68,68,0.14)',
    borderColor: 'rgba(239,68,68,0.32)',
  },
  preStatusPillText: {
    color: '#86efac',
    fontSize: 11,
    fontWeight: '600',
  },
  preToggleRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginBottom: 16,
  },
  preToggleItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  preToggleItemOff: {
    backgroundColor: 'rgba(239,68,68,0.22)',
    borderColor: 'rgba(239,68,68,0.45)',
  },
  preToggleLabel: {
    color: '#fff',
    fontSize: 13.5,
    fontWeight: '600',
  },
  joinCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#6366f1',
    width: '100%',
    paddingVertical: 15,
    borderRadius: 16,
    shadowColor: '#6366f1',
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 8,
  },
  joinCtaText: {
    color: '#fff',
    fontSize: 15.5,
    fontWeight: '700',
  },
  statusText: {
    color: '#cbd5e1',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 14,
  },
  cancelBtn: {
    marginTop: 14,
    paddingVertical: 8,
  },
  cancelBtnText: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '600',
  },
});
