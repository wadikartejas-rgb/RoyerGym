import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar, Alert, Animated } from 'react-native';
import * as Speech from 'expo-speech';
import Body from 'react-native-body-highlighter';
import Svg, { Circle, Line, Rect, G } from 'react-native-svg';

// All Body Parts & Combination Days Database
const WORKOUT_LIBRARY = [
  {
    id: 'bench-press',
    dayGroup: 'Chest & Triceps',
    name: 'Flat Barbell Bench Press',
    angle: '45° Elbow Tuck • Flat Bench',
    setsReps: '4 Sets × 12 Reps (Rest: 60s)',
    tempo: '2s Down • 1s Pause • 1s Push',
    animType: 'bench',
    primaryMuscle: 'chest',
    secondaryMuscle: 'triceps',
    tip: 'खाली बार आणताना श्वास घ्या, छातीजवळ १ सेकंद थांबा आणि वर ढकलताना श्वास सोडा.',
    voiceInstruction: 'Flat Barbell Bench Press. 4 sets of 12 reps. Keep elbows at 45 degrees. Lower slowly for 2 seconds, and push up strong!'
  },
  {
    id: 'tricep-pushdown',
    dayGroup: 'Chest & Triceps',
    name: 'Cable Tricep Pushdown',
    angle: '90° to 180° Elbow Extension',
    setsReps: '3 Sets × 15 Reps (Rest: 45s)',
    tempo: '1s Down • 1s Squeeze • 2s Up',
    animType: 'pushdown',
    primaryMuscle: 'triceps',
    secondaryMuscle: 'forearm',
    tip: 'कोपर कमरेला घट्ट चिकटवून ठेवा; फक्त खालचा हात (forearm) खाली ढकला.',
    voiceInstruction: 'Cable Tricep Pushdown. 3 sets of 15 reps. Lock your elbows to your sides and squeeze your triceps at the bottom.'
  },
  {
    id: 'bicep-curl',
    dayGroup: 'Back & Biceps',
    name: 'Barbell Bicep Curls',
    angle: 'Strict Vertical • Zero Swing',
    setsReps: '4 Sets × 12 Reps (Rest: 60s)',
    tempo: '1s Curl Up • 1s Hold • 2s Lower',
    animType: 'curl',
    primaryMuscle: 'biceps',
    secondaryMuscle: 'forearm',
    tip: 'पाठ सरळ ठेवा, खांदे पुढे झुकवू नका आणि बार हळूहळू खाली आणा.',
    voiceInstruction: 'Barbell Bicep Curls. 4 sets of 12 reps. Keep your back straight, curl the bar up, and lower slowly.'
  },
  {
    id: 'squats',
    dayGroup: 'Legs & Shoulders',
    name: 'Barbell Back Squats',
    angle: '90° Knee Depth • Chest Up',
    setsReps: '4 Sets × 10 Reps (Rest: 90s)',
    tempo: '3s Squat Down • 1s Drive Up',
    animType: 'squat',
    primaryMuscle: 'quadriceps',
    secondaryMuscle: 'gluteal',
    tip: 'पाठ सरळ ठेवा, गुडघे पायाच्या बोटांच्या पुढे जाऊ देऊ नका.',
    voiceInstruction: 'Barbell Back Squats. 4 sets of 10 reps. Keep your chest up, sit back to 90 degrees, and drive up through your heels.'
  }
];

// Live Animated Human Anatomy Exercise Demonstration Component
function LiveAnatomySimulator({ animType }: { animType: string }) {
  const moveAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    moveAnim.setValue(0);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(moveAnim, { toValue: 1, duration: 1100, useNativeDriver: false }),
        Animated.timing(moveAnim, { toValue: 0, duration: 1100, useNativeDriver: false }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [animType]);

  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const id = moveAnim.addListener(({ value }) => setProgress(value));
    return () => moveAnim.removeListener(id);
  }, [moveAnim]);

  // Dynamic joint positions based on exercise type
  const barY = animType === 'bench' ? 75 - progress * 35 : animType === 'squat' ? 45 + progress * 32 : 85 - progress * 38;
  const hipY = animType === 'squat' ? 95 + progress * 30 : 95;
  const headY = animType === 'squat' ? 35 + progress * 30 : 35;

  return (
    <View style={styles.simWrapper}>
      <Svg height="150" width="240" viewBox="0 0 240 150">
        {/* Floor Line */}
        <Line x1="20" y1="140" x2="220" y2="140" stroke="#27272a" strokeWidth="3" />

        {animType === 'bench' ? (
          /* BENCH PRESS LIVE ANATOMY ANIMATION */
          <G>
            {/* Gym Bench */}
            <Rect x="50" y="105" width="140" height="8" rx="4" fill="#3f3f46" />
            <Line x1="70" y1="113" x2="70" y2="140" stroke="#3f3f46" strokeWidth="5" />
            <Line x1="170" y1="113" x2="170" y2="140" stroke="#3f3f46" strokeWidth="5" />
            {/* Athlete Lying Down */}
            <Circle cx="65" cy="93" r="10" fill="#a3e635" />
            <Line x1="75" y1="97" x2="145" y2="97" stroke="#e4e4e7" strokeWidth="8" strokeLinecap="round" />
            <Line x1="145" y1="97" x2="175" y2="128" stroke="#a1a1aa" strokeWidth="6" strokeLinecap="round" />
            {/* Animated Arms Pushing Barbell */}
            <Line x1="100" y1="95" x2="100" y2={barY} stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
            {/* Moving Barbell & Weights */}
            <Line x1="60" y1={barY} x2="140" y2={barY} stroke="#a3e635" strokeWidth="4" />
            <Rect x="54" y={barY - 12} width="6" height="24" rx="2" fill="#facc15" />
            <Rect x="140" y={barY - 12} width="6" height="24" rx="2" fill="#facc15" />
          </G>
        ) : (
          /* STANDING SQUAT / CURL / PUSHDOWN LIVE ANATOMY ANIMATION */
          <G>
            {/* Head & Torso */}
            <Circle cx="120" cy={headY} r="11" fill="#a3e635" />
            <Line x1="120" y1={headY + 12} x2="120" y2={hipY} stroke="#e4e4e7" strokeWidth="8" strokeLinecap="round" />
            {/* Animated Legs (Bends during Squat) */}
            <Line x1="120" y1={hipY} x2={animType === 'squat' ? 100 - progress * 12 : 108} y2="120" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
            <Line x1={animType === 'squat' ? 100 - progress * 12 : 108} y1="120" x2="105" y2="140" stroke="#a1a1aa" strokeWidth="6" strokeLinecap="round" />
            <Line x1="120" y1={hipY} x2={animType === 'squat' ? 140 + progress * 12 : 132} y2="120" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
            <Line x1={animType === 'squat' ? 140 + progress * 12 : 132} y1="120" x2="135" y2="140" stroke="#a1a1aa" strokeWidth="6" strokeLinecap="round" />
            {/* Animated Arms & Barbell */}
            <Line x1="120" y1={headY + 20} x2="95" y2={barY} stroke="#facc15" strokeWidth="5" strokeLinecap="round" />
            <Line x1="120" y1={headY + 20} x2="145" y2={barY} stroke="#facc15" strokeWidth="5" strokeLinecap="round" />
            <Line x1="75" y1={barY} x2="165" y2={barY} stroke="#a3e635" strokeWidth="4" />
            <Rect x="70" y={barY - 10} width="6" height="20" rx="2" fill="#ef4444" />
            <Rect x="164" y={barY - 10} width="6" height="20" rx="2" fill="#ef4444" />
          </G>
        )}
      </Svg>
      <Text style={styles.simLiveBadge}>● LIVE FORM &amp; ANGLE ANIMATION</Text>
    </View>
  );
}

export default function App() {
  const [started, setStarted] = useState(false);
  const [tab, setTab] = useState<'Home' | 'Workout' | 'AI Coach' | 'Progress' | 'Profile'>('Home');
  const [timer, setTimer] = useState(75);
  const [running, setRunning] = useState(false);

  // AI Coach States
  const [selectedCategory, setSelectedCategory] = useState('Chest & Triceps');
  const [selectedExercise, setSelectedExercise] = useState<any>(null);
  const [setActive, setSetActive] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (running && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else if (timer === 0) {
      setRunning(false);
      setTimer(75);
      Alert.alert('Rest Complete! 🔥', 'पुढचा सेट सुरू करा!');
    }
    return () => clearInterval(interval);
  }, [running, timer]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleStartSetWithVoice = (exercise: any) => {
    setSetActive(true);
    Speech.stop();
    Speech.speak(exercise.voiceInstruction, { language: 'en-IN', pitch: 1.0, rate: 0.95 });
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
            <Text style={styles.livePillText}>● AI Anatomy Coach &amp; Live Crowd Active</Text>
          </View>
          <TouchableOpacity style={styles.getStartedBtn} onPress={() => setStarted(true)}>
            <Text style={styles.getStartedText}>GET STARTED  &gt;</Text>
          </TouchableOpacity>
          <Text style={styles.footerCredit}>Powered by RoyerGym Tech • Version 2.1</Text>
        </View>
      </View>
    );
  }

  const filteredExercises = WORKOUT_LIBRARY.filter((e) => e.dayGroup === selectedCategory);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerBrand}>ROYER GYM</Text>
          <Text style={styles.headerSub}>Welcome back, Rohan! 👋</Text>
        </View>
        <View style={styles.streakBadge}>
          <Text style={styles.streakText}>18 Days Streak 🔥</Text>
        </View>
      </View>

      {/* ==================== TAB 3: AI VIRTUAL COACH ==================== */}
      {tab === 'AI Coach' ? (
        <View style={{ flex: 1 }}>
          {!selectedExercise ? (
            <ScrollView contentContainerStyle={styles.scrollBody}>
              <Text style={styles.coachHeading}>🤖 AI Anatomy &amp; Form Guide</Text>
              <Text style={styles.coachSub}>आजचा कॉम्बिनेशन दिवस निवडा आणि अँगल व सेट्स पहा:</Text>

              {/* Combination Day Filter Pills */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
                {['Chest & Triceps', 'Back & Biceps', 'Legs & Shoulders'].map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setSelectedCategory(cat)}
                    style={[styles.catPill, selectedCategory === cat && styles.catPillActive]}
                  >
                    <Text style={[styles.catPillText, selectedCategory === cat && { color: '#000' }]}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {filteredExercises.map((ex) => (
                <TouchableOpacity
                  key={ex.id}
                  style={styles.coachListCard}
                  onPress={() => {
                    setSetActive(false);
                    setSelectedExercise(ex);
                  }}
                >
                  <View style={{ flex: 1, paddingRight: 10 }}>
                    <Text style={styles.exName}>{ex.name}</Text>
                    <Text style={styles.angleTag}>📐 {ex.angle}</Text>
                    <Text style={styles.subText}>⏱️ {ex.setsReps}</Text>
                  </View>
                  <View style={styles.startMiniBadge}>
                    <Text style={styles.startMiniText}>View &gt;</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          ) : (
            /* 3-SECTION ACTIVE WORKOUT MODE WITH LIVE ANATOMY ANIMATION */
            <View style={styles.activeModeContainer}>
              <TouchableOpacity
                onPress={() => {
                  Speech.stop();
                  setSelectedExercise(null);
                }}
                style={styles.backRow}
              >
                <Text style={styles.linkText}>&lt; Back</Text>
                <Text style={styles.activeExTitle}>{selectedExercise.name}</Text>
              </TouchableOpacity>

              {/* 1. TOP 40%: Live Human Anatomy Exercise Animation + Angle/Tempo */}
              <View style={styles.topAnimBox}>
                <LiveAnatomySimulator animType={selectedExercise.animType} />
                <View style={styles.angleInfoBar}>
                  <Text style={styles.angleBadgeText}>📐 {selectedExercise.angle}</Text>
                  <Text style={styles.tempoBadgeText}>⏱️ {selectedExercise.setsReps}</Text>
                </View>
              </View>

              {/* 2. MIDDLE 30%: Body Muscle Map + 2-Line Marathi Form Tip */}
              <View style={styles.middleSection}>
                <View style={styles.bodyWrapper}>
                  <Body
                    data={[
                      { slug: selectedExercise.primaryMuscle, intensity: 2 },
                      { slug: selectedExercise.secondaryMuscle, intensity: 1 },
                    ]}
                    gender="male"
                    side="front"
                    scale={0.52}
                    colors={['#facc15', '#ef4444']}
                  />
                </View>
                <View style={styles.tipBox}>
                  <Text style={styles.muscleLegend}>🔴 Main: {selectedExercise.primaryMuscle.toUpperCase()}  |  🟡 Support: {selectedExercise.secondaryMuscle.toUpperCase()}</Text>
                  <Text style={styles.tempoSmall}>Tempo: {selectedExercise.tempo}</Text>
                  <Text style={styles.formTipText}>💡 {selectedExercise.tip}</Text>
                </View>
              </View>

              {/* 3. BOTTOM 30%: Big Start Set Button + Voice Coach */}
              <View style={styles.bottomSection}>
                <TouchableOpacity
                  style={[styles.bigStartBtn, setActive && { backgroundColor: '#22c55e' }]}
                  onPress={() => handleStartSetWithVoice(selectedExercise)}
                >
                  <Text style={styles.bigStartText}>
                    {setActive ? '🔊 AI VOICE GUIDE SPEAKING...' : '▶ START SET + VOICE GUIDE'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      ) : (
        /* ==================== EXISTING TABS (SAFE & INTACT) ==================== */
        <ScrollView contentContainerStyle={styles.scrollBody}>
          {tab === 'Home' && (
            <>
              <View style={styles.card}>
                <Text style={styles.cardTitle}>Live Gym Crowd Meter</Text>
                <View style={styles.gaugeCircle}>
                  <Text style={styles.gaugeNumber}>24</Text>
                  <Text style={styles.gaugeLabel}>Members Live</Text>
                  <Text style={styles.gaugeStatus}>Ideal Time to Workout</Text>
                </View>
                <TouchableOpacity
                  style={styles.neonBtn}
                  onPress={() => Alert.alert('QR Check-In Ready ✅', 'Biometric ID: BIO-4821\nगेट स्कॅनरसमोर धरल्यास दरवाजा उघडेल.')}
                >
                  <Text style={styles.neonBtnText}>📷  Scan QR to Check-In</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.card}>
                <View style={styles.rowBetween}>
                  <Text style={styles.cardTitle}>Today&apos;s Workout</Text>
                  <TouchableOpacity onPress={() => setTab('AI Coach')}>
                    <Text style={styles.linkText}>Open AI Coach &gt;</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.workoutFocus}>Chest &amp; Triceps</Text>
                <Text style={styles.subText}>2 of 6 Exercises Done • Est. 45 mins</Text>
              </View>
            </>
          )}

          {tab === 'Workout' && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Interactive Workout Logger</Text>
              <View style={styles.exerciseRow}>
                <View>
                  <Text style={styles.exName}>Bench Press</Text>
                  <Text style={styles.subText}>Set 3: 60 kg × 8 reps</Text>
                </View>
                <View style={styles.prBadge}>
                  <Text style={styles.prText}>New PR! 🏆</Text>
                </View>
              </View>

              <View style={styles.timerBox}>
                <Text style={styles.bigTimer}>{formatTime(timer)}</Text>
                <Text style={styles.subText}>Rest Timer • Next: Tricep Pushdown</Text>
                <TouchableOpacity style={styles.neonBtn} onPress={() => setRunning(!running)}>
                  <Text style={styles.neonBtnText}>{running ? '⏸ Pause Timer' : '▶ Start Rest Timer'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {tab === 'Progress' && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Before / After Transformation</Text>
              <View style={styles.vsRow}>
                <View style={styles.photoBox}><Text style={styles.subText}>Month 1{'\n'}78 kg</Text></View>
                <Text style={styles.vsText}>VS</Text>
                <View style={[styles.photoBox, { borderColor: '#a3e635' }]}><Text style={styles.neonText}>Month 5{'\n'}71 kg 🔥</Text></View>
              </View>
              <Text style={styles.macroText}>Calories: 1,420 / 2,200 kcal  •  Water: 2.5L</Text>
            </View>
          )}

          {tab === 'Profile' && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Membership &amp; Biometric Pass</Text>
              <Text style={styles.workoutFocus}>Plan: 3 Months Pro (Active ✅)</Text>
              <Text style={styles.subText}>Biometric ID: BIO-4821</Text>
              <Text style={styles.subText}>Valid Till: 18 Mar 2027</Text>
              <TouchableOpacity style={[styles.neonBtn, { marginTop: 16 }]} onPress={() => setStarted(false)}>
                <Text style={styles.neonBtnText}>Back to Welcome Screen</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      )}

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        {(['Home', 'Workout', 'AI Coach', 'Progress', 'Profile'] as const).map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => {
              Speech.stop();
              setTab(item);
            }}
            style={styles.navItem}
          >
            <Text style={[styles.navText, tab === item && styles.navTextActive]}>
              {item === 'AI Coach' ? '🤖 AI Coach' : item}
            </Text>
          </TouchableOpacity>
        ))}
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
  footerCredit: { color: '#52525b', fontSize: 11, marginTop: 18 },

  container: { flex: 1, backgroundColor: '#09090b', paddingTop: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: '#18181b' },
  headerBrand: { fontSize: 20, fontWeight: '900', color: '#a3e635', letterSpacing: 1 },
  headerSub: { fontSize: 13, color: '#a1a1aa', marginTop: 2 },
  streakBadge: { backgroundColor: '#18181b', borderWidth: 1, borderColor: '#f59e0b', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 16 },
  streakText: { color: '#fbbf24', fontSize: 11, fontWeight: 'bold' },
  scrollBody: { padding: 20, paddingBottom: 90 },
  card: { backgroundColor: '#141417', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: '#27272a', marginBottom: 16 },
  cardTitle: { color: '#ffffff', fontSize: 16, fontWeight: 'bold', marginBottom: 12 },
  gaugeCircle: { width: 170, height: 170, borderRadius: 85, borderWidth: 8, borderColor: '#a3e635', alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginVertical: 14, backgroundColor: '#09090b' },
  gaugeNumber: { color: '#ffffff', fontSize: 40, fontWeight: '900' },
  gaugeLabel: { color: '#a1a1aa', fontSize: 12 },
  gaugeStatus: { color: '#a3e635', fontSize: 10, fontWeight: 'bold', marginTop: 4 },
  neonBtn: { backgroundColor: '#a3e635', paddingVertical: 14, borderRadius: 14, alignItems: 'center', marginTop: 10, width: '100%' },
  neonBtnText: { color: '#000000', fontWeight: '900', fontSize: 14 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  linkText: { color: '#a3e635', fontSize: 12, fontWeight: 'bold' },
  workoutFocus: { color: '#a3e635', fontSize: 18, fontWeight: '800', marginBottom: 4 },
  subText: { color: '#a1a1aa', fontSize: 12 },
  exerciseRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#09090b', padding: 14, borderRadius: 14, marginBottom: 16 },
  exName: { color: '#ffffff', fontSize: 15, fontWeight: 'bold' },
  prBadge: { backgroundColor: '#3f6212', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  prText: { color: '#a3e635', fontSize: 11, fontWeight: 'bold' },
  timerBox: { alignItems: 'center', backgroundColor: '#09090b', padding: 20, borderRadius: 16 },
  bigTimer: { color: '#ffffff', fontSize: 48, fontWeight: '900', letterSpacing: 2, marginBottom: 6 },
  vsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 12 },
  photoBox: { width: '42%', height: 110, backgroundColor: '#09090b', borderRadius: 14, borderWidth: 1, borderColor: '#27272a', alignItems: 'center', justifyContent: 'center' },
  vsText: { color: '#a3e635', fontWeight: '900', fontSize: 16 },
  neonText: { color: '#a3e635', fontSize: 13, fontWeight: 'bold', textAlign: 'center' },
  macroText: { color: '#d4d4d8', fontSize: 12, textAlign: 'center', marginTop: 8 },

  // AI Coach Category & Cards
  coachHeading: { color: '#a3e635', fontSize: 20, fontWeight: '900', marginBottom: 4 },
  coachSub: { color: '#a1a1aa', fontSize: 12, marginBottom: 14 },
  catPill: { backgroundColor: '#18181b', borderWidth: 1, borderColor: '#27272a', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, marginRight: 8 },
  catPillActive: { backgroundColor: '#a3e635', borderColor: '#a3e635' },
  catPillText: { color: '#d4d4d8', fontSize: 12, fontWeight: 'bold' },
  coachListCard: { backgroundColor: '#141417', borderWidth: 1, borderColor: '#27272a', padding: 16, borderRadius: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  angleTag: { color: '#facc15', fontSize: 11, fontWeight: '600', marginVertical: 3 },
  startMiniBadge: { backgroundColor: '#a3e635', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  startMiniText: { color: '#000', fontWeight: '900', fontSize: 12 },

  // 3-Section Active Workout Mode
  activeModeContainer: { flex: 1, paddingHorizontal: 16, paddingBottom: 75, justifyContent: 'space-between' },
  backRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  activeExTitle: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  topAnimBox: { flex: 0.44, backgroundColor: '#141417', borderRadius: 18, borderWidth: 1, borderColor: '#3f6212', justifyContent: 'space-between', alignItems: 'center', padding: 10 },
  simWrapper: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  simLiveBadge: { color: '#a3e635', fontSize: 10, fontWeight: 'bold', letterSpacing: 1, marginTop: 2 },
  angleInfoBar: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', backgroundColor: '#09090b', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  angleBadgeText: { color: '#facc15', fontSize: 11, fontWeight: 'bold' },
  tempoBadgeText: { color: '#38bdf8', fontSize: 11, fontWeight: 'bold' },

  middleSection: { flex: 0.34, flexDirection: 'row', backgroundColor: '#141417', borderRadius: 18, borderWidth: 1, borderColor: '#27272a', padding: 10, alignItems: 'center', marginVertical: 6 },
  bodyWrapper: { width: 95, alignItems: 'center', justifyContent: 'center' },
  tipBox: { flex: 1, paddingLeft: 8 },
  muscleLegend: { color: '#fbbf24', fontSize: 10, fontWeight: 'bold', marginBottom: 4 },
  tempoSmall: { color: '#a3e635', fontSize: 11, fontWeight: 'bold', marginBottom: 4 },
  formTipText: { color: '#e4e4e7', fontSize: 12, lineHeight: 17 },

  bottomSection: { flex: 0.18, justifyContent: 'center' },
  bigStartBtn: { backgroundColor: '#a3e635', paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
  bigStartText: { color: '#000000', fontWeight: '900', fontSize: 15, letterSpacing: 0.5 },

  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#111113', borderTopWidth: 1, borderTopColor: '#27272a', paddingVertical: 14, position: 'absolute', bottom: 0, width: '100%' },
  navItem: { alignItems: 'center' },
  navText: { color: '#71717a', fontSize: 11, fontWeight: 'bold' },
  navTextActive: { color: '#a3e635' }
});
