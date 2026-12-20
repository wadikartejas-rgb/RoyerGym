import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar, Alert, Animated } from 'react-native';
import * as Speech from 'expo-speech';
import Body from 'react-native-body-highlighter';
import Svg, { Circle, Line, Rect, G } from 'react-native-svg';

// Complete All-Body Workout Library with Biomechanical Angles & Marathi Form Guides
const WORKOUT_LIBRARY = [
  {
    id: 'bench-press',
    dayGroup: 'Chest & Triceps',
    name: 'Flat Barbell Bench Press',
    angle: '45° Elbow Tuck • Mid-Chest Line',
    setsReps: '4 Sets × 12 Reps (Rest: 60s)',
    tempo: '2s Down • 1s Pause • 1s Push',
    animType: 'bench',
    primaryMuscle: 'chest',
    secondaryMuscle: 'triceps',
    tip: 'बार बरोबर छातीच्या मध्यभागी आणा, १ सेकंद थांबा आणि श्वास सोडत वर ढकला.',
    voiceInstruction: 'Flat Barbell Bench Press. Lower the bar to your mid chest, pause for 1 second, and press up strong.'
  },
  {
    id: 'tricep-pushdown',
    dayGroup: 'Chest & Triceps',
    name: 'Cable Tricep Pushdown',
    angle: '90° to 180° Elbow Lock',
    setsReps: '3 Sets × 15 Reps (Rest: 45s)',
    tempo: '1s Down • 1s Squeeze • 2s Up',
    animType: 'pushdown',
    primaryMuscle: 'triceps',
    secondaryMuscle: 'forearm',
    tip: 'कोपर कमरेला चिकटवून ठेवा; फक्त खालचा हात खाली ढकलून ट्रायसेप्स दाबा.',
    voiceInstruction: 'Cable Tricep Pushdown. Lock your elbows to your ribs and extend fully downward.'
  },
  {
    id: 'lat-pulldown',
    dayGroup: 'Back & Biceps',
    name: 'Wide-Grip Lat Pulldown',
    angle: '15° Slight Lean • Collarbone Pull',
    setsReps: '4 Sets × 12 Reps (Rest: 60s)',
    tempo: '1s Pull Down • 1s Squeeze • 2s Up',
    animType: 'latpulldown',
    primaryMuscle: 'upper-back',
    secondaryMuscle: 'biceps',
    tip: 'पाठ किंचित मागे झुकवून बार छातीच्या वरच्या भागापर्यंत खेचा आणि पाठीचे स्नायू दाबा.',
    voiceInstruction: 'Wide Grip Lat Pulldown. Pull the bar down to your upper chest, squeeze your lats, and return slowly.'
  },
  {
    id: 'bicep-curl',
    dayGroup: 'Back & Biceps',
    name: 'Standing Barbell Curls',
    angle: 'Strict Vertical • Zero Body Swing',
    setsReps: '4 Sets × 12 Reps (Rest: 60s)',
    tempo: '1s Curl Up • 1s Hold • 2s Lower',
    animType: 'curl',
    primaryMuscle: 'biceps',
    secondaryMuscle: 'forearm',
    tip: 'कंबर न हलवता कोपरातून बार वर कर्ल करा आणि हळूहळू खाली आणा.',
    voiceInstruction: 'Standing Barbell Curls. Keep your elbows pinned and curl the bar smoothly toward your shoulders.'
  },
  {
    id: 'shoulder-press',
    dayGroup: 'Shoulders & Abs',
    name: 'Overhead Barbell Press',
    angle: '90° Vertical Drive • Core Tight',
    setsReps: '4 Sets × 10 Reps (Rest: 60s)',
    tempo: '1s Press Up • 2s Controlled Down',
    animType: 'shoulderpress',
    primaryMuscle: 'deltoids',
    secondaryMuscle: 'triceps',
    tip: 'पोट घट्ट ठेवून बार हनुवटीपासून डोक्याच्या बरोबर वर सरळ रेषेत ढकला.',
    voiceInstruction: 'Overhead Barbell Press. Brace your core and press the weight straight overhead.'
  },
  {
    id: 'abs-crunch',
    dayGroup: 'Shoulders & Abs',
    name: 'Floor Abdominal Crunches',
    angle: '35° Upper Torso Curl • Chin Up',
    setsReps: '3 Sets × 20 Reps (Rest: 45s)',
    tempo: '1s Crunch Up • 1s Squeeze • 2s Down',
    animType: 'crunch',
    primaryMuscle: 'abs',
    secondaryMuscle: 'obliques',
    tip: 'मानेला हिसका न देता पोटाच्या स्नायूंच्या ताकदीने खांदे जमिनीपासून वर उचला.',
    voiceInstruction: 'Floor Abdominal Crunches. Exhale as you curl your shoulders off the floor and squeeze your abs.'
  },
  {
    id: 'squats',
    dayGroup: 'Legs & Core',
    name: 'Barbell Back Squats',
    angle: '90° Parallel Depth • Back Straight',
    setsReps: '4 Sets × 10 Reps (Rest: 90s)',
    tempo: '3s Squat Down • 1s Drive Up',
    animType: 'squat',
    primaryMuscle: 'quadriceps',
    secondaryMuscle: 'gluteal',
    tip: 'छाती वर आणि पाठ सरळ ठेवून खुर्चीवर बसल्याप्रमाणे ९० अंश खाली बसा.',
    voiceInstruction: 'Barbell Back Squats. Keep your chest up, descend to 90 degrees, and push through your heels.'
  }
];

// Universal Biomechanical Human Anatomy Animator for ALL Body Parts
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

  // 1. Bench Press (Mid-chest vertical path)
  const benchBarY = 82 - progress * 40;
  const benchElbowX = 112 - progress * 8;
  const benchElbowY = 92 - progress * 24;

  // 2. Seated Lat Pulldown (Pulls bar from y=28 down to collarbone y=66)
  const latBarY = 28 + progress * 38;

  // 3. Standing Exercises (Squat, Curl, Pushdown, Shoulder Press)
  const squatDrop = animType === 'squat' ? progress * 32 : 0;
  const headY = 34 + squatDrop;
  const hipY = 90 + squatDrop;

  const wristY =
    animType === 'pushdown'
      ? 62 + progress * 34
      : animType === 'curl'
      ? 88 - progress * 38
      : animType === 'shoulderpress'
      ? 48 - progress * 34
      : 44 + squatDrop;

  // 4. Floor Crunches (Torso lifts from flat y=132 up to 35-deg angle y=102)
  const crunchHeadX = 68 + progress * 18;
  const crunchHeadY = 128 - progress * 28;

  return (
    <View style={styles.simWrapper}>
      <Svg height="155" width="260" viewBox="0 0 260 155">
        {/* Gym Floor */}
        <Line x1="15" y1="145" x2="245" y2="145" stroke="#27272a" strokeWidth="3" />

        {/* CASE A: FLAT BENCH PRESS (CHEST) */}
        {animType === 'bench' && (
          <G>
            <Line x1="78" y1="35" x2="78" y2="145" stroke="#52525b" strokeWidth="4" />
            <Rect x="45" y="106" width="145" height="9" rx="4" fill="#3f3f46" />
            <Line x1="65" y1="115" x2="65" y2="145" stroke="#3f3f46" strokeWidth="5" />
            <Line x1="170" y1="115" x2="170" y2="145" stroke="#3f3f46" strokeWidth="5" />
            <Circle cx="58" cy="95" r="9.5" fill="#d4d4d8" />
            <Rect x="70" y="92" width="76" height="14" rx="7" fill="#52525b" />
            <Rect x="86" y="88" width="26" height="10" rx="5" fill={progress > 0.4 ? '#ef4444' : '#f97316'} />
            <Line x1="144" y1="99" x2="186" y2="103" stroke="#71717a" strokeWidth="11" strokeLinecap="round" />
            <Line x1="186" y1="103" x2="195" y2="142" stroke="#52525b" strokeWidth="8" strokeLinecap="round" />
            <Line x1="92" y1="94" x2={benchElbowX} y2={benchElbowY} stroke="#facc15" strokeWidth="7" strokeLinecap="round" />
            <Line x1={benchElbowX} y1={benchElbowY} x2="100" y2={benchBarY} stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
            <Line x1="72" y1={benchBarY} x2="128" y2={benchBarY} stroke="#a3e635" strokeWidth="3.5" />
            <Rect x="94" y={benchBarY - 14} width="12" height="28" rx="3" fill="#a3e635" />
          </G>
        )}

        {/* CASE B: SEATED LAT PULLDOWN (BACK) */}
        {animType === 'latpulldown' && (
          <G>
            <Line x1="120" y1="10" x2="120" y2="145" stroke="#3f3f46" strokeWidth="5" />
            <Line x1="85" y1="12" x2="155" y2="12" stroke="#3f3f46" strokeWidth="5" />
            <Line x1="120" y1="12" x2="120" y2={latBarY} stroke="#a1a1aa" strokeWidth="2" strokeDasharray="3" />
            <Rect x="95" y="108" width="50" height="8" rx="4" fill="#52525b" />
            <Line x1="120" y1="116" x2="120" y2="145" stroke="#52525b" strokeWidth="5" />
            <Circle cx="120" cy="52" r="10" fill="#d4d4d8" />
            <Rect x="104" y="64" width="32" height="42" rx="10" fill={progress > 0.4 ? '#ef4444' : '#52525b'} />
            <Line x1="103" y1="68" x2="88" y2={latBarY} stroke="#facc15" strokeWidth="6" strokeLinecap="round" />
            <Line x1="137" y1="68" x2="152" y2={latBarY} stroke="#facc15" strokeWidth="6" strokeLinecap="round" />
            <Line x1="76" y1={latBarY} x2="164" y2={latBarY} stroke="#a3e635" strokeWidth="4" />
          </G>
        )}

        {/* CASE C: FLOOR ABDOMINAL CRUNCHES (ABS / CORE) */}
        {animType === 'crunch' && (
          <G>
            {/* Exercise Mat */}
            <Rect x="40" y="138" width="175" height="6" rx="3" fill="#3f3f46" />
            {/* Bent Legs */}
            <Line x1="130" y1="132" x2="162" y2="104" stroke="#71717a" strokeWidth="10" strokeLinecap="round" />
            <Line x1="162" y1="104" x2="188" y2="136" stroke="#52525b" strokeWidth="8" strokeLinecap="round" />
            {/* Crunching Upper Torso & Head */}
            <Line x1={crunchHeadX + 10} y1={crunchHeadY + 4} x2="130" y2="132" stroke="#52525b" strokeWidth="13" strokeLinecap="round" />
            <Rect x="98" y={120 - progress * 10} width="24" height="10" rx="4" fill={progress > 0.4 ? '#ef4444' : '#f97316'} />
            <Circle cx={crunchHeadX} cy={crunchHeadY} r="9.5" fill="#d4d4d8" />
            <Line x1={crunchHeadX + 14} y1={crunchHeadY + 4} x2={crunchHeadX + 42} y2={crunchHeadY - 4} stroke="#facc15" strokeWidth="5" strokeLinecap="round" />
          </G>
        )}

        {/* CASE D: STANDING EXERCISES (SQUATS / BICEPS / TRICEPS / SHOULDERS) */}
        {(animType === 'squat' || animType === 'curl' || animType === 'pushdown' || animType === 'shoulderpress') && (
          <G>
            {animType === 'pushdown' && (
              <G>
                <Line x1="178" y1="14" x2="178" y2="145" stroke="#3f3f46" strokeWidth="5" />
                <Line x1="138" y1="16" x2="178" y2="16" stroke="#3f3f46" strokeWidth="5" />
                <Line x1="145" y1="16" x2="145" y2={wristY} stroke="#a1a1aa" strokeWidth="2" strokeDasharray="3" />
              </G>
            )}

            <Circle cx="120" cy={headY} r="10.5" fill="#d4d4d8" />
            <Rect x="104" y={headY + 13} width="32" height="44" rx="10" fill="#52525b" />
            <Rect x="108" y={headY + 17} width="24" height="12" rx="4" fill="#71717a" />

            {/* Legs */}
            <Line x1="112" y1={hipY} x2={animType === 'squat' ? 92 - progress * 10 : 110} y2="116" stroke={animType === 'squat' ? '#ef4444' : '#71717a'} strokeWidth="10" strokeLinecap="round" />
            <Line x1={animType === 'squat' ? 92 - progress * 10 : 110} y1="116" x2="108" y2="143" stroke="#52525b" strokeWidth="8" strokeLinecap="round" />
            <Line x1="128" y1={hipY} x2={animType === 'squat' ? 148 + progress * 10 : 130} y2="116" stroke={animType === 'squat' ? '#ef4444' : '#71717a'} strokeWidth="10" strokeLinecap="round" />
            <Line x1={animType === 'squat' ? 148 + progress * 10 : 130} y1="116" x2="132" y2="143" stroke="#52525b" strokeWidth="8" strokeLinecap="round" />

            {/* Shoulders & Arms */}
            <Circle cx="102" cy={headY + 18} r="6" fill={animType === 'shoulderpress' ? '#ef4444' : '#71717a'} />
            <Circle cx="138" cy={headY + 18} r="6" fill={animType === 'shoulderpress' ? '#ef4444' : '#71717a'} />
            <Line x1="102" y1={headY + 18} x2="95" y2={headY + 42} stroke={animType === 'curl' || animType === 'pushdown' ? '#ef4444' : '#facc15'} strokeWidth="7" strokeLinecap="round" />
            <Line x1="95" y1={headY + 42} x2="95" y2={wristY} stroke="#facc15" strokeWidth="6" strokeLinecap="round" />
            <Line x1="138" y1={headY + 18} x2="145" y2={headY + 42} stroke={animType === 'curl' || animType === 'pushdown' ? '#ef4444' : '#facc15'} strokeWidth="7" strokeLinecap="round" />
            <Line x1="145" y1={headY + 42} x2="145" y2={wristY} stroke="#facc15" strokeWidth="6" strokeLinecap="round" />

            {/* Barbell */}
            <Line x1="76" y1={wristY} x2="164" y2={wristY} stroke="#a3e635" strokeWidth="4" />
            <Rect x="70" y={wristY - 11} width="7" height="22" rx="2" fill="#a3e635" />
            <Rect x="163" y={wristY - 11} width="7" height="22" rx="2" fill="#a3e635" />
          </G>
        )}
      </Svg>
      <Text style={styles.simLiveBadge}>● ANATOMY FORM &amp; ANGLE SIMULATOR</Text>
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
            <Text style={styles.livePillText}>● Full-Body AI Anatomy Coach Active</Text>
          </View>
          <TouchableOpacity style={styles.getStartedBtn} onPress={() => setStarted(true)}>
            <Text style={styles.getStartedText}>GET STARTED  &gt;</Text>
          </TouchableOpacity>
          <Text style={styles.footerCredit}>Powered by RoyerGym Tech • Version 2.2</Text>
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

      {/* ==================== TAB 3: ALL-BODY AI VIRTUAL COACH ==================== */}
      {tab === 'AI Coach' ? (
        <View style={{ flex: 1 }}>
          {!selectedExercise ? (
            <ScrollView contentContainerStyle={styles.scrollBody}>
              <Text style={styles.coachHeading}>🤖 AI Anatomy &amp; Form Guide</Text>
              <Text style={styles.coachSub}>कोणताही बॉडी पार्ट निवडा — अचूक अँगल व ॲनिमेशन पहा:</Text>

              {/* All Body Combination Filter Pills */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
                {['Chest & Triceps', 'Back & Biceps', 'Shoulders & Abs', 'Legs & Core'].map((cat) => (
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
                    <Text style={styles.startMiniText}>Start &gt;</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          ) : (
            /* 3-SECTION ACTIVE WORKOUT MODE */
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

              {/* 1. TOP 44%: Biomechanical Human Anatomy Exercise Animation */}
              <View style={styles.topAnimBox}>
                <LiveAnatomySimulator animType={selectedExercise.animType} />
                <View style={styles.angleInfoBar}>
                  <Text style={styles.angleBadgeText}>📐 {selectedExercise.angle}</Text>
                  <Text style={styles.tempoBadgeText}>⏱️ {selectedExercise.setsReps}</Text>
                </View>
              </View>

              {/* 2. MIDDLE 34%: Body Muscle Map + Marathi Tip */}
              <View style={styles.middleSection}>
                <View style={styles.bodyWrapper}>
                  <Body
                    data={[
                      { slug: selectedExercise.primaryMuscle, intensity: 2 },
                      { slug: selectedExercise.secondaryMuscle, intensity: 1 },
                    ]}
                    gender="male"
                    side={selectedExercise.primaryMuscle === 'upper-back' ? 'back' : 'front'}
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

              {/* 3. BOTTOM 18%: Start Set + Voice Guide */}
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

  coachHeading: { color: '#a3e635', fontSize: 20, fontWeight: '900', marginBottom: 4 },
  coachSub: { color: '#a1a1aa', fontSize: 12, marginBottom: 14 },
  catPill: { backgroundColor: '#18181b', borderWidth: 1, borderColor: '#27272a', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, marginRight: 8 },
  catPillActive: { backgroundColor: '#a3e635', borderColor: '#a3e635' },
  catPillText: { color: '#d4d4d8', fontSize: 12, fontWeight: 'bold' },
  coachListCard: { backgroundColor: '#141417', borderWidth: 1, borderColor: '#27272a', padding: 16, borderRadius: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  angleTag: { color: '#facc15', fontSize: 11, fontWeight: '600', marginVertical: 3 },
  startMiniBadge: { backgroundColor: '#a3e635', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  startMiniText: { color: '#000', fontWeight: '900', fontSize: 12 },

  activeModeContainer: { flex: 1, paddingHorizontal: 16, paddingBottom: 75, justifyContent: 'space-between' },
  backRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  activeExTitle: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  topAnimBox: { flex: 0.44, backgroundColor: '#141417', borderRadius: 18, borderWidth: 1, borderColor: '#3f6212', justifyContent: 'space-between', alignItems: 'center', padding: 10 },
  simWrapper: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  simLiveBadge: { color: '#a3e635', fontSize: 10, fontWeight: 'bold', letterSpacing: 1, marginTop: 2 },
  angleInfoBar: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', backgroundColor: '#09090b', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  angleBadgeText: { color: '#facc15', fontSize: 10, fontWeight: 'bold' },
  tempoBadgeText: { color: '#38bdf8', fontSize: 10, fontWeight: 'bold' },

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
