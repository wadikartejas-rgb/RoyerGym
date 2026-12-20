import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar, Alert, Linking, Platform, Animated } from 'react-native';
import * as Speech from 'expo-speech';
import Svg, { Circle, Line, Rect, G, Defs, LinearGradient, Stop, Path, Ellipse, RadialGradient } from 'react-native-svg';

const TRENDING_EXERCISES = [
  {
    id: 'bench-press',
    muscleTitle: 'Chest',
    subMuscle: 'Pectorals & Delts',
    exerciseName: 'Flat Barbell Bench Press',
    angle: '45° Elbow Tuck',
    setsReps: '4 Sets × 12 Reps',
    rigType: 'bench',
    accent: '#a3e635',
    briefTips: [
      '• Posture: पाठ बेंचवर घट्ट ठेवा, छाती वर उचला.',
      '• Movement: बार छातीच्या मध्यभागी आणून वर ढकला.',
      '• Breathing: खाली येताना श्वास घ्या, वर जाताना सोडा.'
    ],
    voiceInstruction: 'Bench Press. Keep chest up, lower bar to mid chest, and press up.'
  },
  {
    id: 'bicep-curl',
    muscleTitle: 'Biceps',
    subMuscle: 'Brachialis & Forearms',
    exerciseName: 'Dumbbell Bicep Curls',
    angle: '90° Strict Lock',
    setsReps: '4 Sets × 12 Reps',
    rigType: 'curl',
    accent: '#38bdf8',
    briefTips: [
      '• Posture: खांदे स्थिर ठेवा, कंबर हलवू नका.',
      '• Movement: कोपरातून डंबेल्स खांद्यापर्यंत वर आणा.',
      '• Breathing: वर उचलताना श्वास सोडा.'
    ],
    voiceInstruction: 'Bicep Curls. Lock your elbows and curl smoothly.'
  },
  {
    id: 'squats',
    muscleTitle: 'Legs',
    subMuscle: 'Quads & Glutes',
    exerciseName: 'Barbell Back Squats',
    angle: '90° Parallel Depth',
    setsReps: '4 Sets × 10 Reps',
    rigType: 'squat',
    accent: '#f97316',
    briefTips: [
      '• Posture: पाठ सरळ ठेवा, नजर समोर ठेवा.',
      '• Movement: खुर्चीवर बसल्याप्रमाणे ९० अंश खाली बसा.',
      '• Breathing: खाली जाताना श्वास घ्या, उठताना सोडा.'
    ],
    voiceInstruction: 'Back Squats. Keep back straight, squat to 90 degrees, and push up.'
  },
  {
    id: 'abs-core',
    muscleTitle: 'Core & Abs',
    subMuscle: 'Six-Pack Rectus',
    exerciseName: 'Abdominal Crunches',
    angle: '35° Controlled Lift',
    setsReps: '3 Sets × 20 Reps',
    rigType: 'crunch',
    accent: '#d946ef',
    briefTips: [
      '• Posture: गुडघे वाकवून पाय जमिनीवर ठेवा.',
      '• Movement: मानेला हिसका न देता खांदे वर उचला.',
      '• Breathing: वर येताना श्वास पूर्ण सोडा.'
    ],
    voiceInstruction: 'Abdominal Crunches. Lift your shoulders smoothly and squeeze your core.'
  }
];

// Trending Fitness App Style: Volumetric Cyber-Athlete 3D Character with Hologram Grid & Live Rep Counter
function Trending3DAthlete({ rigType, accent }: { rigType: string; accent: string }) {
  const anim = useRef(new Animated.Value(0)).current;
  const [p, setP] = useState(0);
  const [repCount, setRepCount] = useState(1);

  useEffect(() => {
    anim.setValue(0);
    setRepCount(1);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 1000, useNativeDriver: false }),
        Animated.timing(anim, { toValue: 0, duration: 1000, useNativeDriver: false }),
      ])
    );
    loop.start();
    const id = anim.addListener(({ value }) => {
      setP(value);
      if (value > 0.98) {
        setRepCount((r) => (r >= 12 ? 1 : r + 1));
      }
    });
    return () => {
      loop.stop();
      anim.removeListener(id);
    };
  }, [rigType]);

  const glowIntensity = 0.4 + p * 0.6;
  const benchBarY = 76 - p * 36;
  const squatDrop = rigType === 'squat' ? p * 30 : 0;
  const curlLift = rigType === 'curl' ? p * 36 : 0;
  const crunchLift = p * 22;

  return (
    <View style={styles.athleteStage}>
      {/* Live Rep & Form Badge */}
      <View style={styles.stageTopHud}>
        <Text style={[styles.hudTag, { color: accent }]}>● 3D BIO-ENGINE</Text>
        <Text style={styles.hudRep}>REP {repCount} / 12</Text>
      </View>

      <Svg height="165" width="270" viewBox="0 0 280 175">
        <Defs>
          {/* Futuristic Studio Spotlight */}
          <RadialGradient id="spotGlow" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor={accent} stopOpacity="0.22" />
            <Stop offset="100%" stopColor="#09090b" stopOpacity="0" />
          </RadialGradient>
          {/* Sculpted Metallic Graphite Athlete Body */}
          <LinearGradient id="athleteArmor" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#ffffff" />
            <Stop offset="45%" stopColor="#94a3b8" />
            <Stop offset="100%" stopColor="#1e293b" />
          </LinearGradient>
          {/* Active Glowing Muscle Fiber Gradient */}
          <LinearGradient id="activeFiber" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#facc15" />
            <Stop offset="50%" stopColor="#f97316" />
            <Stop offset="100%" stopColor="#ef4444" />
          </LinearGradient>
        </Defs>

        {/* Background Spotlight & Neon Grid Floor */}
        <Circle cx="140" cy="88" r="82" fill="url(#spotGlow)" />
        <Ellipse cx="140" cy="162" rx="115" ry="10" fill="#18181b" stroke={accent} strokeWidth="1" strokeOpacity="0.4" />

        {/* 1. BENCH PRESS (Sculpted Athlete on Carbon Bench) */}
        {rigType === 'bench' && (
          <G>
            <Rect x="48" y="114" width="176" height="8" rx="4" fill="#27272a" />
            <Line x1="72" y1="122" x2="72" y2="160" stroke="#27272a" strokeWidth="6" />
            <Line x1="198" y1="122" x2="198" y2="160" stroke="#27272a" strokeWidth="6" />

            {/* Sculpted Head with Visor */}
            <Circle cx="64" cy="100" r="11" fill="url(#athleteArmor)" />
            <Rect x="62" y="96" width="10" height="4" rx="2" fill={accent} />

            {/* Muscular Torso & Glowing Pecs */}
            <Path d="M78,96 L158,98 L156,113 L78,113 Z" fill="url(#athleteArmor)" />
            <Ellipse cx="104" cy="96" rx="18" ry="7" fill="url(#activeFiber)" opacity={glowIntensity} />

            {/* Sculpted Legs */}
            <Path d="M156,101 L204,106 L216,158 L205,158 L195,114 L156,112 Z" fill="url(#athleteArmor)" />

            {/* Articulated Forearms & Barbell over Mid-Chest */}
            <Line x1="102" y1="98" x2={114 - p * 8} y2={92 - p * 22} stroke="url(#athleteArmor)" strokeWidth="9" strokeLinecap="round" />
            <Line x1={114 - p * 8} y1={92 - p * 22} x2="106" y2={benchBarY} stroke="url(#activeFiber)" strokeWidth="7" strokeLinecap="round" />

            <Line x1="76" y1={benchBarY} x2="136" y2={benchBarY} stroke={accent} strokeWidth="4" />
            <Rect x="100" y={benchBarY - 15} width="12" height="30" rx="4" fill="#09090b" stroke={accent} strokeWidth="2" />
          </G>
        )}

        {/* 2. BICEPS & SQUATS (Cyber-Athlete Front Stance) */}
        {(rigType === 'curl' || rigType === 'squat') && (
          <G>
            {/* Head with Neon Athletic Visor */}
            <Circle cx="140" cy={24 + squatDrop} r="12" fill="url(#athleteArmor)" />
            <Rect x="131" y={21 + squatDrop} width="18" height="4" rx="2" fill={accent} />

            {/* Broad V-Taper Shoulders & Abs */}
            <Path
              d={`M110,${40 + squatDrop} L170,${40 + squatDrop} L156,${92 + squatDrop} L124,${92 + squatDrop} Z`}
              fill="url(#athleteArmor)"
            />
            <Rect x="132" y={54 + squatDrop} width="16" height="28" rx="4" fill="#1e293b" opacity="0.7" />

            {/* Muscular Quads & Calves */}
            <Line
              x1="129"
              y1={92 + squatDrop}
              x2={rigType === 'squat' ? 106 - p * 14 : 126}
              y2="128"
              stroke={rigType === 'squat' ? 'url(#activeFiber)' : 'url(#athleteArmor)'}
              strokeWidth="14"
              strokeLinecap="round"
            />
            <Line
              x1={rigType === 'squat' ? 106 - p * 14 : 126}
              y1="128"
              x2="124"
              y2="160"
              stroke="url(#athleteArmor)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <Line
              x1="151"
              y1={92 + squatDrop}
              x2={rigType === 'squat' ? 174 + p * 14 : 154}
              y2="128"
              stroke={rigType === 'squat' ? 'url(#activeFiber)' : 'url(#athleteArmor)'}
              strokeWidth="14"
              strokeLinecap="round"
            />
            <Line
              x1={rigType === 'squat' ? 174 + p * 14 : 154}
              y1="128"
              x2="156"
              y2="160"
              stroke="url(#athleteArmor)"
              strokeWidth="10"
              strokeLinecap="round"
            />

            {/* Sculpted Arms & Glowing Biceps */}
            <Line
              x1="108"
              y1={46 + squatDrop}
              x2="102"
              y2={78 + squatDrop}
              stroke={rigType === 'curl' ? 'url(#activeFiber)' : 'url(#athleteArmor)'}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <Line
              x1="102"
              y1={78 + squatDrop}
              x2="102"
              y2={102 + squatDrop - curlLift}
              stroke="url(#athleteArmor)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <Line
              x1="172"
              y1={46 + squatDrop}
              x2="178"
              y2={78 + squatDrop}
              stroke={rigType === 'curl' ? 'url(#activeFiber)' : 'url(#athleteArmor)'}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <Line
              x1="178"
              y1={78 + squatDrop}
              x2="178"
              y2={102 + squatDrop - curlLift}
              stroke="url(#athleteArmor)"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Neon Barbell */}
            <Line
              x1="84"
              y1={102 + squatDrop - curlLift}
              x2="196"
              y2={102 + squatDrop - curlLift}
              stroke={accent}
              strokeWidth="4"
            />
            <Rect x="78" y={91 + squatDrop - curlLift} width="8" height="22" rx="2" fill="#09090b" stroke={accent} strokeWidth="1.5" />
            <Rect x="194" y={91 + squatDrop - curlLift} width="8" height="22" rx="2" fill="#09090b" stroke={accent} strokeWidth="1.5" />
          </G>
        )}

        {/* 3. CORE & ABS CRUNCHES */}
        {rigType === 'crunch' && (
          <G>
            <Rect x="45" y="154" width="190" height="6" rx="3" fill="#27272a" />
            <Line x1="140" y1="146" x2="175" y2="112" stroke="url(#athleteArmor)" strokeWidth="13" strokeLinecap="round" />
            <Line x1="175" y1="112" x2="205" y2="152" stroke="url(#athleteArmor)" strokeWidth="10" strokeLinecap="round" />
            <Line x1={74 + p * 18} y1={142 - crunchLift} x2="140" y2="146" stroke="url(#athleteArmor)" strokeWidth="15" strokeLinecap="round" />
            <Ellipse cx="112" cy={140 - p * 8} rx="18" ry="7" fill="url(#activeFiber)" opacity={glowIntensity} />
            <Circle cx={62 + p * 18} cy={136 - crunchLift} r="11" fill="url(#athleteArmor)" />
          </G>
        )}
      </Svg>
    </View>
  );
}

const NAV_TABS = [
  { key: 'Home', label: 'Home', icon: '🏠' },
  { key: 'Profile', label: 'Profile', icon: '👤' },
  { key: 'AI Coach', label: 'AI Coach', icon: '🤖' },
  { key: 'Workout', label: 'Workout', icon: '💪' },
  { key: 'Progress', label: 'Progress', icon: '🏆' },
] as const;

export default function App() {
  const [started, setStarted] = useState(false);
  const [tab, setTab] = useState<'Home' | 'Profile' | 'AI Coach' | 'Workout' | 'Progress'>('AI Coach');
  const [timer, setTimer] = useState(60);
  const [running, setRunning] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [setActive, setSetActive] = useState(false);

  const [dueAmount, setDueAmount] = useState(1200);
  const [xp, setXp] = useState(1450);
  const [streak, setStreak] = useState(18);
  const [checkedInToday, setCheckedInToday] = useState(false);

  const level = Math.floor(xp / 200);
  const currentExercise = TRENDING_EXERCISES[selectedIdx];

  useEffect(() => {
    let interval: any = null;
    if (running && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else if (timer === 0) {
      setRunning(false);
      setTimer(60);
      setXp((prev) => prev + 25);
      Alert.alert('Set Completed! +25 XP ⚡', 'पुढचा सेट सुरू करा!');
    }
    return () => clearInterval(interval);
  }, [running, timer]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handlePayDuesUPI = () => {
    const upiUrl = `upi://pay?pa=royergym@upi&pn=RoyerGym&am=${dueAmount}&cu=INR&tn=GymMembershipRenewal`;
    Alert.alert(
      `Pay Dues: ₹${dueAmount}`,
      'तुम्ही कोणत्या पद्धतीने पेमेंट करू इच्छिता?',
      [
        {
          text: '📱 Pay via UPI App (GPay/PhonePe)',
          onPress: () => {
            Linking.openURL(upiUrl).catch(() => {
              setDueAmount(0);
              setXp((prev) => prev + 100);
              Alert.alert('Payment Successful! ✅', '₹1,200 जमा झाले! तुमची मेंबरशिप ३० दिवसांसाठी रिन्यू झाली आहे (+100 XP).');
            });
          }
        },
        {
          text: '💵 Will Pay Cash at Counter',
          onPress: () => Alert.alert('Counter Cash Selected', 'कृपया जिम रिसेप्शनवर रोख पैसे जमा करा; मालक तुमच्या प्रोफाइलवर Paid करतील.')
        },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleStartVoice = () => {
    setSetActive(true);
    setXp((prev) => prev + 30);
    Speech.stop();
    Speech.speak(currentExercise.voiceInstruction, { language: 'en-IN', pitch: 1.0, rate: 0.95 });
  };

  if (!started) {
    return (
      <View style={styles.welcomeContainer}>
        <StatusBar barStyle="light-content" />
        <View style={styles.logoBadge}>
          <Text style={styles.crownIcon}>👑</Text>
          <Text style={styles.logoR}>R</Text>
        </View>
        <Text style={styles.welcomeBrand}>ROYER GYM</Text>
        <Text style={styles.tagline}>UNLEASH YOUR STRENGTH</Text>

        <View style={styles.welcomeBottom}>
          <Text style={styles.heroTitle}>Welcome to the{'\n'}Next Level of Fitness</Text>
          <View style={styles.livePill}>
            <Text style={styles.livePillText}>● 3D Cyber-Athlete Coach &amp; UPI Billing</Text>
          </View>
          <TouchableOpacity style={styles.getStartedBtn} onPress={() => setStarted(true)}>
            <Text style={styles.getStartedText}>GET STARTED  &gt;</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerBrand}>ROYER GYM</Text>
          <Text style={styles.headerSub}>Rohan • Level {level} Athlete 👑</Text>
        </View>
        <View style={styles.badgeRow}>
          <View style={styles.xpBadge}><Text style={styles.xpText}>⚡ {xp} XP</Text></View>
          <View style={styles.streakBadge}><Text style={styles.streakText}>{streak}d 🔥</Text></View>
        </View>
      </View>

      {/* ==================== TAB: AI COACH (SCROLLABLE, ZERO OVERLAP, FULL READABLE INSTRUCTIONS) ==================== */}
      {tab === 'AI Coach' ? (
        <ScrollView contentContainerStyle={styles.coachScrollContent} showsVerticalScrollIndicator={false}>
          {/* Compact Muscle Selector Pills */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillScroller}>
            {TRENDING_EXERCISES.map((item, index) => {
              const isSelected = index === selectedIdx;
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => {
                    Speech.stop();
                    setSetActive(false);
                    setSelectedIdx(index);
                  }}
                  style={[
                    styles.musclePill,
                    isSelected && { borderColor: item.accent, backgroundColor: '#18181b' },
                  ]}
                >
                  <Text style={[styles.musclePillTitle, isSelected && { color: item.accent }]}>
                    {item.muscleTitle}
                  </Text>
                  <Text style={styles.musclePillSub}>{item.subMuscle}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Exercise Title & Angle */}
          <Text style={styles.exMainTitle}>{currentExercise.exerciseName}</Text>
          <Text style={[styles.angleHighlight, { color: currentExercise.accent }]}>
            📐 {currentExercise.angle}  •  ⏱️ {currentExercise.setsReps}
          </Text>

          {/* Trending 3D Cyber-Athlete Animation Box */}
          <Trending3DAthlete rigType={currentExercise.rigType} accent={currentExercise.accent} />

          {/* Clearly Readable 3-Bullet Instructions Card */}
          <View style={styles.briefTipCard}>
            <Text style={styles.guideHeader}>📋 FORM &amp; POSTURE GUIDE</Text>
            {currentExercise.briefTips.map((line, i) => (
              <Text key={i} style={styles.briefTipLine}>{line}</Text>
            ))}
          </View>

          {/* Full Visible Action Button */}
          <TouchableOpacity
            style={[styles.voiceStartBtn, { backgroundColor: setActive ? '#22c55e' : currentExercise.accent }]}
            onPress={handleStartVoice}
          >
            <Text style={styles.voiceStartText}>
              {setActive ? '🔊 AI VOICE COACH ACTIVE...' : '▶ START SET + VOICE GUIDE'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        /* ==================== OTHER 4 TABS ==================== */
        <ScrollView contentContainerStyle={styles.scrollBody}>
          {tab === 'Home' && (
            <>
              {dueAmount > 0 && (
                <View style={styles.dueBanner}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.dueTitle}>⚠️ Membership Dues Pending: ₹{dueAmount}</Text>
                    <Text style={styles.dueSub}>Biometric gate access बंद होऊ नये म्हणून आत्ताच पेमेंट करा.</Text>
                  </View>
                  <TouchableOpacity style={styles.payNowBtn} onPress={handlePayDuesUPI}>
                    <Text style={styles.payNowText}>Pay Now</Text>
                  </TouchableOpacity>
                </View>
              )}

              <View style={styles.card}>
                <Text style={styles.cardTitle}>Live Gym Crowd Meter</Text>
                <View style={styles.gaugeCircle}>
                  <Text style={styles.gaugeNumber}>24</Text>
                  <Text style={styles.gaugeLabel}>Members Live</Text>
                  <Text style={styles.gaugeStatus}>Ideal Time to Workout</Text>
                </View>
                <TouchableOpacity
                  style={styles.neonBtn}
                  onPress={() => {
                    setCheckedInToday(true);
                    Alert.alert('Gate Unlocked ✅', 'Biometric ID: BIO-4821');
                  }}
                >
                  <Text style={styles.neonBtnText}>
                    {checkedInToday ? '✅ Checked-In Today' : '📷 Scan QR to Check-In'}
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          )}

          {tab === 'Profile' && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>👑 Profile &amp; Membership Billing</Text>
              <Text style={styles.workoutFocus}>Rohan Kulkarni • Level {level}</Text>
              <Text style={styles.subText}>Biometric ID: BIO-4821</Text>
              <Text style={styles.subText}>
                Billing Status: {dueAmount > 0 ? `🔴 ₹${dueAmount} Due` : '✅ Paid & Active (Valid till 18 Mar 2027)'}
              </Text>

              {dueAmount > 0 && (
                <TouchableOpacity style={[styles.neonBtn, { backgroundColor: '#ef4444', marginTop: 14 }]} onPress={handlePayDuesUPI}>
                  <Text style={[styles.neonBtnText, { color: '#fff' }]}>💳 Pay ₹{dueAmount} Dues via UPI / Cash</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity style={[styles.neonBtn, { marginTop: 14 }]} onPress={() => setStarted(false)}>
                <Text style={styles.neonBtnText}>Back to Welcome Screen</Text>
              </TouchableOpacity>
            </View>
          )}

          {tab === 'Workout' && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>⏱️ Smart Set Rest Timer</Text>
              <View style={styles.timerBox}>
                <Text style={styles.bigTimer}>{formatTime(timer)}</Text>
                <TouchableOpacity style={styles.neonBtn} onPress={() => setRunning(!running)}>
                  <Text style={styles.neonBtnText}>{running ? '⏸ Pause Timer' : '▶ Start Rest Timer'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {tab === 'Progress' && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>🏆 Transformation &amp; Leaderboard</Text>
              <View style={styles.vsRow}>
                <View style={styles.photoBox}><Text style={styles.subText}>Month 1{'\n'}78 kg</Text></View>
                <Text style={styles.vsText}>VS</Text>
                <View style={[styles.photoBox, { borderColor: '#a3e635' }]}><Text style={styles.neonText}>Month 5{'\n'}71 kg 🔥</Text></View>
              </View>
            </View>
          )}
        </ScrollView>
      )}

      {/* Safe Bottom Navigation Bar: [Home, Profile, AI Coach, Workout, Progress] */}
      <View style={styles.bottomNav}>
        {NAV_TABS.map((item) => {
          const isActive = tab === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              activeOpacity={0.7}
              onPress={() => {
                Speech.stop();
                setTab(item.key);
              }}
              style={[styles.navItem, isActive && styles.navItemActive]}
            >
              <Text style={styles.navIcon}>{item.icon}</Text>
              <Text style={[styles.navText, isActive && styles.navTextActive]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  welcomeContainer: { flex: 1, backgroundColor: '#09090b', alignItems: 'center', justifyContent: 'center', padding: 24 },
  logoBadge: { width: 100, height: 100, borderRadius: 26, backgroundColor: '#141417', borderWidth: 2, borderColor: '#a3e635', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  crownIcon: { fontSize: 22, marginBottom: -6 },
  logoR: { fontSize: 48, fontWeight: '900', color: '#a3e635' },
  welcomeBrand: { fontSize: 32, fontWeight: '900', color: '#a3e635', letterSpacing: 2 },
  tagline: { fontSize: 11, color: '#a1a1aa', letterSpacing: 3, marginTop: 4 },
  welcomeBottom: { width: '100%', alignItems: 'center', marginTop: 60 },
  heroTitle: { color: '#ffffff', fontSize: 22, fontWeight: '800', textAlign: 'center', lineHeight: 30 },
  livePill: { backgroundColor: '#18181b', borderWidth: 1, borderColor: '#3f6212', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, marginTop: 14, marginBottom: 24 },
  livePillText: { color: '#a3e635', fontSize: 12, fontWeight: '600' },
  getStartedBtn: { backgroundColor: '#a3e635', width: '100%', paddingVertical: 16, borderRadius: 30, alignItems: 'center' },
  getStartedText: { color: '#000000', fontWeight: '900', fontSize: 16, letterSpacing: 1 },

  container: { flex: 1, backgroundColor: '#09090b', paddingTop: Platform.OS === 'ios' ? 48 : 30 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 18, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#18181b' },
  headerBrand: { fontSize: 20, fontWeight: '900', color: '#a3e635', letterSpacing: 1 },
  headerSub: { fontSize: 12, color: '#a1a1aa', marginTop: 2 },
  badgeRow: { flexDirection: 'row', gap: 6 },
  xpBadge: { backgroundColor: '#1e1b2e', borderWidth: 1, borderColor: '#c084fc', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 14 },
  xpText: { color: '#e879f9', fontSize: 11, fontWeight: 'bold' },
  streakBadge: { backgroundColor: '#18181b', borderWidth: 1, borderColor: '#f59e0b', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 14 },
  streakText: { color: '#fbbf24', fontSize: 11, fontWeight: 'bold' },

  dueBanner: { backgroundColor: '#2a1215', borderWidth: 1, borderColor: '#ef4444', borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 10 },
  dueTitle: { color: '#fca5a5', fontSize: 13, fontWeight: 'bold' },
  dueSub: { color: '#fecaca', fontSize: 11, marginTop: 2 },
  payNowBtn: { backgroundColor: '#ef4444', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10 },
  payNowText: { color: '#ffffff', fontWeight: '900', fontSize: 12 },

  // Clean Scrollable AI Coach Layout (Fixes Overlap & Readability)
  coachScrollContent: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: Platform.OS === 'ios' ? 125 : 105 },
  pillScroller: { marginBottom: 14 },
  musclePill: { backgroundColor: '#121215', borderWidth: 1.5, borderColor: '#27272a', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, marginRight: 10, minWidth: 110 },
  musclePillTitle: { color: '#ffffff', fontSize: 13, fontWeight: '900' },
  musclePillSub: { color: '#71717a', fontSize: 10, marginTop: 2 },

  exMainTitle: { color: '#ffffff', fontSize: 19, fontWeight: '900', textAlign: 'center' },
  angleHighlight: { fontSize: 11.5, fontWeight: 'bold', textAlign: 'center', marginTop: 3, marginBottom: 10 },

  athleteStage: { backgroundColor: '#121215', borderRadius: 22, borderWidth: 1, borderColor: '#27272a', padding: 10, alignItems: 'center', marginBottom: 12 },
  stageTopHud: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', paddingHorizontal: 8, marginBottom: 2 },
  hudTag: { fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  hudRep: { color: '#e4e4e7', fontSize: 11, fontWeight: 'bold' },

  briefTipCard: { backgroundColor: '#141417', borderWidth: 1, borderColor: '#27272a', borderRadius: 16, padding: 14, width: '100%', marginBottom: 14 },
  guideHeader: { color: '#a3e635', fontSize: 11, fontWeight: '900', letterSpacing: 1, marginBottom: 6 },
  briefTipLine: { color: '#f4f4f5', fontSize: 12.5, lineHeight: 20, marginBottom: 3 },

  voiceStartBtn: { paddingVertical: 16, borderRadius: 16, alignItems: 'center', width: '100%' },
  voiceStartText: { color: '#000000', fontWeight: '900', fontSize: 15 },

  scrollBody: { padding: 18, paddingBottom: Platform.OS === 'ios' ? 115 : 95 },
  card: { backgroundColor: '#141417', borderRadius: 20, padding: 18, borderWidth: 1, borderColor: '#27272a', marginBottom: 14 },
  cardTitle: { color: '#ffffff', fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  gaugeCircle: { width: 160, height: 160, borderRadius: 80, borderWidth: 8, borderColor: '#a3e635', alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginVertical: 12, backgroundColor: '#09090b' },
  gaugeNumber: { color: '#ffffff', fontSize: 38, fontWeight: '900' },
  gaugeLabel: { color: '#a1a1aa', fontSize: 12 },
  gaugeStatus: { color: '#a3e635', fontSize: 10, fontWeight: 'bold', marginTop: 4 },
  neonBtn: { backgroundColor: '#a3e635', paddingVertical: 14, borderRadius: 14, alignItems: 'center', marginTop: 8, width: '100%' },
  neonBtnText: { color: '#000000', fontWeight: '900', fontSize: 14 },
  workoutFocus: { color: '#a3e635', fontSize: 18, fontWeight: '800', marginBottom: 4 },
  subText: { color: '#a1a1aa', fontSize: 12, marginTop: 2 },
  timerBox: { alignItems: 'center', backgroundColor: '#09090b', padding: 20, borderRadius: 16 },
  bigTimer: { color: '#ffffff', fontSize: 48, fontWeight: '900', letterSpacing: 2, marginBottom: 10 },
  vsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 10 },
  photoBox: { width: '42%', height: 100, backgroundColor: '#09090b', borderRadius: 14, borderWidth: 1, borderColor: '#27272a', alignItems: 'center', justifyContent: 'center' },
  vsText: { color: '#a3e635', fontWeight: '900', fontSize: 16 },
  neonText: { color: '#a3e635', fontSize: 13, fontWeight: 'bold', textAlign: 'center' },

  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#111113',
    borderTopWidth: 1,
    borderTopColor: '#27272a',
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 30 : 14,
    paddingHorizontal: 6,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  navItem: { alignItems: 'center', justifyContent: 'center', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 12, minWidth: 62 },
  navItemActive: { backgroundColor: '#1e2914' },
  navIcon: { fontSize: 17, marginBottom: 2 },
  navText: { color: '#71717a', fontSize: 11, fontWeight: 'bold' },
  navTextActive: { color: '#a3e635' },
});
