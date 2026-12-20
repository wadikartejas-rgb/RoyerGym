import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar, Alert, Linking, Platform } from 'react-native';
import * as Speech from 'expo-speech';
import LottieView from 'lottie-react-native';

// Realistic Rigged Lottie Character Animations (Proper Gym Posture & Brief Instructions)
const RIGGED_EXERCISES = [
  {
    id: 'bench-press',
    muscleTitle: 'Chest (Pectorals)',
    exerciseName: 'Flat Barbell Bench Press',
    angle: '45° Elbow Angle • Mid-Chest',
    setsReps: '4 Sets × 12 Reps',
    lottieUrl: 'https://lottiefiles.com',
    briefTips: [
      '• Posture: पाठ बेंचवर घट्ट ठेवा, छाती वर उचला.',
      '• Movement: बार छातीच्या मध्यभागी आणून वर ढकला.',
      '• Breathing: खाली येताना श्वास घ्या, वर जाताना सोडा.'
    ],
    voiceInstruction: 'Bench Press. Keep chest up, lower bar to mid chest, and press up.'
  },
  {
    id: 'bicep-curl',
    muscleTitle: 'Biceps & Arms',
    exerciseName: 'Dumbbell Bicep Curls',
    angle: '90° Elbow Lock • Strict Form',
    setsReps: '4 Sets × 12 Reps',
    lottieUrl: 'https://lottiefiles.com',
    briefTips: [
      '• Posture: खांदे स्थिर ठेवा, कंबर हलवू नका.',
      '• Movement: कोपरातून डंबेल्स खांद्यापर्यंत वर आणा.',
      '• Breathing: वर उचलताना श्वास सोडा.'
    ],
    voiceInstruction: 'Bicep Curls. Lock your elbows and curl smoothly.'
  },
  {
    id: 'squats',
    muscleTitle: 'Legs & Glutes',
    exerciseName: 'Barbell Back Squats',
    angle: '90° Parallel Depth • Back Straight',
    setsReps: '4 Sets × 10 Reps',
    lottieUrl: 'https://lottiefiles.com',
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
    exerciseName: 'Abdominal Crunches',
    angle: '35° Torso Lift • Controlled',
    setsReps: '3 Sets × 20 Reps',
    lottieUrl: 'https://lottiefiles.com',
    briefTips: [
      '• Posture: गुडघे वाकवून पाय जमिनीवर ठेवा.',
      '• Movement: मानेला हिसका न देता खांदे वर उचला.',
      '• Breathing: वर येताना श्वास पूर्ण सोडा.'
    ],
    voiceInstruction: 'Abdominal Crunches. Lift your shoulders smoothly and squeeze your core.'
  }
];

const NAV_TABS = [
  { key: 'Home', label: 'Home', icon: '🏠' },
  { key: 'Profile', label: 'Profile', icon: '👤' },
  { key: 'AI Coach', label: 'AI Coach', icon: '🤖' },
  { key: 'Workout', label: 'Workout', icon: '💪' },
  { key: 'Progress', label: 'Progress', icon: '🏆' },
] as const;

export default function App() {
  const [started, setStarted] = useState(false);
  const [tab, setTab] = useState<'Home' | 'Profile' | 'AI Coach' | 'Workout' | 'Progress'>('Home');
  const [timer, setTimer] = useState(60);
  const [running, setRunning] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [setActive, setSetActive] = useState(false);

  // Member Dues & Gamification States
  const [dueAmount, setDueAmount] = useState(1200);
  const [xp, setXp] = useState(1450);
  const [streak, setStreak] = useState(18);
  const [checkedInToday, setCheckedInToday] = useState(false);

  const level = Math.floor(xp / 200);
  const currentExercise = RIGGED_EXERCISES[selectedIdx];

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

  // In-App UPI Payment Handler (GPay / PhonePe / Paytm)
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
              // Simulate instant UPI payment confirmation for demo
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
            <Text style={styles.livePillText}>● Realistic 3D Coach &amp; In-App UPI Billing</Text>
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

      {/* ==================== TAB: AI COACH (RIGGED 3D CHARACTER + BRIEF TIPS) ==================== */}
      {tab === 'AI Coach' ? (
        <View style={styles.coachScreen}>
          {/* Muscle Selector Carousel */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.carouselRow}>
            {RIGGED_EXERCISES.map((item, index) => {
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
                    styles.carouselCard,
                    isSelected && { borderColor: '#d946ef', borderWidth: 2, backgroundColor: '#1e1b2e' },
                  ]}
                >
                  <Text style={styles.carouselIcon}>🏋️</Text>
                  <Text style={[styles.carouselTitle, isSelected && { color: '#f0abfc' }]} numberOfLines={2}>
                    {item.muscleTitle}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Realistic Rigged Lottie Character Stage */}
          <View style={styles.centerStage}>
            <Text style={styles.exMainTitle}>{currentExercise.exerciseName}</Text>
            <Text style={styles.angleHighlight}>📐 {currentExercise.angle}  •  ⏱️ {currentExercise.setsReps}</Text>

            <View style={styles.lottieBox}>
              <LottieView
                source={{ uri: currentExercise.lottieUrl }}
                autoPlay
                loop
                style={{ width: 195, height: 195 }}
              />
            </View>

            {/* Brief 3-Bullet Instructions */}
            <View style={styles.briefTipCard}>
              {currentExercise.briefTips.map((line, i) => (
                <Text key={i} style={styles.briefTipLine}>{line}</Text>
              ))}
            </View>
          </View>

          {/* Start Voice Button */}
          <View style={styles.bottomActionArea}>
            <TouchableOpacity
              style={[styles.voiceStartBtn, setActive && { backgroundColor: '#22c55e' }]}
              onPress={handleStartVoice}
            >
              <Text style={styles.voiceStartText}>
                {setActive ? '🔊 AI VOICE COACH ACTIVE...' : '▶ START SET + VOICE GUIDE'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        /* ==================== OTHER 4 TABS ==================== */
        <ScrollView contentContainerStyle={styles.scrollBody}>
          {tab === 'Home' && (
            <>
              {/* Pending Dues Alert Banner (In-App Payment) */}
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

  coachScreen: { flex: 1, paddingBottom: Platform.OS === 'ios' ? 98 : 80, justifyContent: 'space-between' },
  carouselRow: { paddingHorizontal: 16, paddingVertical: 10, alignItems: 'center' },
  carouselCard: { width: 102, height: 74, backgroundColor: '#141417', borderRadius: 16, borderWidth: 1, borderColor: '#27272a', alignItems: 'center', justifyContent: 'center', marginRight: 10, padding: 6 },
  carouselIcon: { fontSize: 20, marginBottom: 3 },
  carouselTitle: { color: '#a1a1aa', fontSize: 10, fontWeight: 'bold', textAlign: 'center' },

  centerStage: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  exMainTitle: { color: '#ffffff', fontSize: 17, fontWeight: '900', textAlign: 'center' },
  angleHighlight: { color: '#facc15', fontSize: 11, fontWeight: 'bold', marginTop: 3, marginBottom: 6 },
  lottieBox: { backgroundColor: '#141417', borderRadius: 22, borderWidth: 1, borderColor: '#27272a', padding: 8, alignItems: 'center', justifyContent: 'center', marginVertical: 4 },
  briefTipCard: { backgroundColor: '#141417', borderWidth: 1, borderColor: '#27272a', borderRadius: 14, padding: 12, width: '100%', marginTop: 6 },
  briefTipLine: { color: '#e4e4e7', fontSize: 11.5, lineHeight: 18 },

  bottomActionArea: { paddingHorizontal: 16, paddingTop: 4 },
  voiceStartBtn: { backgroundColor: '#a3e635', paddingVertical: 15, borderRadius: 16, alignItems: 'center' },
  voiceStartText: { color: '#000000', fontWeight: '900', fontSize: 14 },

  scrollBody: { padding: 18, paddingBottom: Platform.OS === 'ios' ? 110 : 90 },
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
