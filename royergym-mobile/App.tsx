import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar, Alert, Animated, Platform } from 'react-native';
import * as Speech from 'expo-speech';
import Svg, { Circle, Line, Rect, G, Defs, LinearGradient, Stop, Path, Ellipse } from 'react-native-svg';

const MANNEQUIN_EXERCISES = [
  {
    id: 'rear-delt-fly',
    muscleTitle: 'Upper Back & Rear Delts',
    exerciseName: 'Bent-Over Dumbbell Fly',
    angle: '45° Hip Hinge • Neutral Spine',
    setsReps: '4 Sets × 12 Reps (Rest: 60s)',
    animType: 'bentover',
    glowColor: '#f97316',
    rimColor: '#c084fc',
    tip: 'कंबर ४५ अंशांत वाकवून पाठ सरळ ठेवा; दोन्ही हातांतील डंबेल्स बाजूला उचलून पाठीचे स्नायू दाबा.',
    voiceInstruction: 'Bent Over Dumbbell Fly. Hinge at your hips, keep your back flat, and raise the dumbbells out to squeeze your rear delts.'
  },
  {
    id: 'chest-press',
    muscleTitle: 'Pectorals (Chest)',
    exerciseName: 'Flat Barbell Bench Press',
    angle: '45° Elbow Tuck • Mid-Chest',
    setsReps: '4 Sets × 12 Reps (Rest: 60s)',
    animType: 'bench',
    glowColor: '#ef4444',
    rimColor: '#a3e635',
    tip: 'बार बरोबर छातीच्या मध्यभागी आणा, १ सेकंद थांबा आणि श्वास सोडत वर ढकला.',
    voiceInstruction: 'Flat Barbell Bench Press. Lower the bar to mid chest, pause briefly, and press upward.'
  },
  {
    id: 'bicep-curl',
    muscleTitle: 'Biceps & Forearms',
    exerciseName: 'Standing Dumbbell Curls',
    angle: 'Strict Elbow Lock • Zero Swing',
    setsReps: '4 Sets × 12 Reps (Rest: 45s)',
    animType: 'curl',
    glowColor: '#f97316',
    rimColor: '#38bdf8',
    tip: 'कोपर शरीराशी लॉक ठेवून डंबेल्स खांद्यापर्यंत वर आणा आणि हळूहळू खाली सोडा.',
    voiceInstruction: 'Standing Dumbbell Curls. Keep your elbows locked at your sides and squeeze your biceps at the top.'
  },
  {
    id: 'leg-squat',
    muscleTitle: 'Quadriceps & Glutes',
    exerciseName: 'Barbell Back Squats',
    angle: '90° Parallel Depth • Core Tight',
    setsReps: '4 Sets × 10 Reps (Rest: 90s)',
    animType: 'squat',
    glowColor: '#ef4444',
    rimColor: '#c084fc',
    tip: 'छाती वर आणि पाठ सरळ ठेवून खुर्चीवर बसल्याप्रमाणे ९० अंश खाली बसा.',
    voiceInstruction: 'Barbell Back Squats. Sit back to 90 degrees with your chest up, and drive through your heels.'
  }
];

function Mannequin3DAnimator({ exercise }: { exercise: any }) {
  const anim = useRef(new Animated.Value(0)).current;
  const [p, setP] = useState(0);

  useEffect(() => {
    anim.setValue(0);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 1150, useNativeDriver: false }),
        Animated.timing(anim, { toValue: 0, duration: 1150, useNativeDriver: false }),
      ])
    );
    loop.start();
    const listener = anim.addListener(({ value }) => setP(value));
    return () => {
      loop.stop();
      anim.removeListener(listener);
    };
  }, [exercise.id]);

  const muscleOpacity = 0.45 + p * 0.55;
  const armSpread = p * 36;
  const dbY = 144 - p * 34;
  const benchBarY = 94 - p * 42;
  const squatDrop = exercise.animType === 'squat' ? p * 34 : 0;
  const curlLift = exercise.animType === 'curl' ? p * 38 : 0;

  return (
    <View style={styles.mannequinStage}>
      <Svg height="200" width="280" viewBox="0 0 290 210">
        <Defs>
          <LinearGradient id="body3D" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#e4e4e7" />
            <Stop offset="50%" stopColor="#9ca3af" />
            <Stop offset="100%" stopColor="#3f3f46" />
          </LinearGradient>
          <LinearGradient id="neonMuscle" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={exercise.rimColor} />
            <Stop offset="45%" stopColor={exercise.glowColor} />
            <Stop offset="100%" stopColor="#991b1b" />
          </LinearGradient>
        </Defs>

        <Ellipse cx="145" cy="194" rx="95" ry="10" fill="#18181b" />

        {exercise.animType === 'bentover' && (
          <G>
            <Path d="M122,112 Q114,148 118,188 L128,188 Q130,148 134,115 Z" fill="url(#body3D)" />
            <Path d="M168,112 Q176,148 172,188 L162,188 Q160,148 156,115 Z" fill="url(#body3D)" />
            <Path
              d="M102,84 Q145,70 188,84 L174,118 Q145,112 116,118 Z"
              fill="url(#body3D)"
              stroke={exercise.rimColor}
              strokeWidth="1.5"
            />
            <Path
              d="M110,83 Q145,74 180,83 L166,104 Q145,98 124,104 Z"
              fill="url(#neonMuscle)"
              opacity={muscleOpacity}
            />
            <Ellipse cx="103" cy="91" rx="14" ry="10" fill="url(#neonMuscle)" opacity={muscleOpacity} />
            <Ellipse cx="187" cy="91" rx="14" ry="10" fill="url(#neonMuscle)" opacity={muscleOpacity} />
            <Ellipse cx="145" cy="108" rx="14" ry="17" fill="url(#body3D)" />

            <Line x1="98" y1="92" x2={76 - armSpread} y2={dbY - 12} stroke="url(#body3D)" strokeWidth="11" strokeLinecap="round" />
            <Line x1={76 - armSpread} y1={dbY - 12} x2={68 - armSpread} y2={dbY} stroke="url(#body3D)" strokeWidth="9" strokeLinecap="round" />
            <Line x1="192" y1="92" x2={214 + armSpread} y2={dbY - 12} stroke="url(#body3D)" strokeWidth="11" strokeLinecap="round" />
            <Line x1={214 + armSpread} y1={dbY - 12} x2={222 + armSpread} y2={dbY} stroke="url(#body3D)" strokeWidth="9" strokeLinecap="round" />

            <G transform={`translate(${68 - armSpread}, ${dbY})`}>
              <Rect x="-14" y="-3" width="28" height="6" rx="2" fill="#d4d4d8" />
              <Rect x="-16" y="-11" width="6" height="22" rx="2" fill="#27272a" stroke="#a1a1aa" strokeWidth="1" />
              <Rect x="10" y="-11" width="6" height="22" rx="2" fill="#27272a" stroke="#a1a1aa" strokeWidth="1" />
            </G>
            <G transform={`translate(${222 + armSpread}, ${dbY})`}>
              <Rect x="-14" y="-3" width="28" height="6" rx="2" fill="#d4d4d8" />
              <Rect x="-16" y="-11" width="6" height="22" rx="2" fill="#27272a" stroke="#a1a1aa" strokeWidth="1" />
              <Rect x="10" y="-11" width="6" height="22" rx="2" fill="#27272a" stroke="#a1a1aa" strokeWidth="1" />
            </G>
          </G>
        )}

        {exercise.animType === 'bench' && (
          <G>
            <Rect x="55" y="132" width="175" height="10" rx="5" fill="#27272a" />
            <Line x1="78" y1="142" x2="78" y2="188" stroke="#27272a" strokeWidth="6" />
            <Line x1="205" y1="142" x2="205" y2="188" stroke="#27272a" strokeWidth="6" />
            <Circle cx="72" cy="118" r="12" fill="url(#body3D)" />
            <Rect x="86" y="114" width="90" height="18" rx="9" fill="url(#body3D)" />
            <Ellipse cx="116" cy="113" rx="18" ry="8" fill="url(#neonMuscle)" opacity={muscleOpacity} />
            <Line x1="172" y1="122" x2="220" y2="128" stroke="url(#body3D)" strokeWidth="13" strokeLinecap="round" />
            <Line x1="220" y1="128" x2="230" y2="184" stroke="url(#body3D)" strokeWidth="10" strokeLinecap="round" />
            <Line x1="112" y1="116" x2={132 - p * 10} y2={110 - p * 26} stroke="url(#body3D)" strokeWidth="9" strokeLinecap="round" />
            <Line x1={132 - p * 10} y1={110 - p * 26} x2="118" y2={benchBarY} stroke="url(#body3D)" strokeWidth="8" strokeLinecap="round" />
            <Line x1="88" y1={benchBarY} x2="148" y2={benchBarY} stroke="#a3e635" strokeWidth="4" />
            <Rect x="111" y={benchBarY - 16} width="14" height="32" rx="4" fill="#27272a" stroke="#a3e635" strokeWidth="2" />
          </G>
        )}

        {(exercise.animType === 'curl' || exercise.animType === 'squat') && (
          <G>
            <Circle cx="145" cy={30 + squatDrop} r="13" fill="url(#body3D)" />
            <Path
              d={`M120,${48 + squatDrop} L170,${48 + squatDrop} L160,${104 + squatDrop} L130,${104 + squatDrop} Z`}
              fill="url(#body3D)"
            />
            <Line
              x1="135"
              y1={104 + squatDrop}
              x2={exercise.animType === 'squat' ? 112 - p * 14 : 132}
              y2="144"
              stroke={exercise.animType === 'squat' ? 'url(#neonMuscle)' : 'url(#body3D)'}
              strokeWidth="14"
              strokeLinecap="round"
            />
            <Line
              x1={exercise.animType === 'squat' ? 112 - p * 14 : 132}
              y1="144"
              x2="130"
              y2="188"
              stroke="url(#body3D)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <Line
              x1="155"
              y1={104 + squatDrop}
              x2={exercise.animType === 'squat' ? 178 + p * 14 : 158}
              y2="144"
              stroke={exercise.animType === 'squat' ? 'url(#neonMuscle)' : 'url(#body3D)'}
              strokeWidth="14"
              strokeLinecap="round"
            />
            <Line
              x1={exercise.animType === 'squat' ? 178 + p * 14 : 158}
              y1="144"
              x2="160"
              y2="188"
              stroke="url(#body3D)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <Line
              x1="118"
              y1={54 + squatDrop}
              x2="112"
              y2={88 + squatDrop}
              stroke={exercise.animType === 'curl' ? 'url(#neonMuscle)' : 'url(#body3D)'}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <Line
              x1="112"
              y1={88 + squatDrop}
              x2="112"
              y2={112 + squatDrop - curlLift}
              stroke="url(#body3D)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <Line
              x1="172"
              y1={54 + squatDrop}
              x2="178"
              y2={88 + squatDrop}
              stroke={exercise.animType === 'curl' ? 'url(#neonMuscle)' : 'url(#body3D)'}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <Line
              x1="178"
              y1={88 + squatDrop}
              x2="178"
              y2={112 + squatDrop - curlLift}
              stroke="url(#body3D)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <Line x1="94" y1={112 + squatDrop - curlLift} x2="196" y2={112 + squatDrop - curlLift} stroke="#a3e635" strokeWidth="4" />
            <Rect x="88" y={100 + squatDrop - curlLift} width="8" height="24" rx="2" fill="#27272a" stroke="#a3e635" strokeWidth="1.5" />
            <Rect x="194" y={100 + squatDrop - curlLift} width="8" height="24" rx="2" fill="#27272a" stroke="#a3e635" strokeWidth="1.5" />
          </G>
        )}
      </Svg>
    </View>
  );
}

// Exact Requested Navigation Order: [Home, Profile, AI Coach, Workout, Progress]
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
  const [timer, setTimer] = useState(75);
  const [running, setRunning] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [setActive, setSetActive] = useState(false);

  // Gamification States (XP, Level, Streak, Daily Quests)
  const [xp, setXp] = useState(1450);
  const [streak, setStreak] = useState(18);
  const [checkedInToday, setCheckedInToday] = useState(false);

  const level = Math.floor(xp / 200);
  const levelProgress = ((xp % 200) / 200) * 100;
  const currentExercise = MANNEQUIN_EXERCISES[selectedIdx];

  useEffect(() => {
    let interval: any = null;
    if (running && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else if (timer === 0) {
      setRunning(false);
      setTimer(75);
      setXp((prev) => prev + 25);
      Alert.alert('Set Completed! +25 XP ⚡', 'पुढचा सेट सुरू करा — You earned 25 XP!');
    }
    return () => clearInterval(interval);
  }, [running, timer]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleStartVoice = () => {
    setSetActive(true);
    setXp((prev) => prev + 30);
    Speech.stop();
    Speech.speak(currentExercise.voiceInstruction, { language: 'en-IN', pitch: 1.0, rate: 0.95 });
  };

  const handleCheckIn = () => {
    if (!checkedInToday) {
      setCheckedInToday(true);
      setXp((prev) => prev + 50);
      setStreak((s) => s + 1);
      Alert.alert('Gate Unlocked +50 XP! 👑', `Biometric ID: BIO-4821\nतुमची स्ट्रीक आता ${streak + 1} दिवसांची झाली आहे! 🔥`);
    } else {
      Alert.alert('Already Checked In ✅', 'Biometric ID: BIO-4821 ॲक्टिव्ह आहे.');
    }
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
            <Text style={styles.livePillText}>● 3D Anatomy AI Coach &amp; Gamified Fitness</Text>
          </View>
          <TouchableOpacity style={styles.getStartedBtn} onPress={() => setStarted(true)}>
            <Text style={styles.getStartedText}>GET STARTED  &gt;</Text>
          </TouchableOpacity>
          <Text style={styles.footerCredit}>Powered by RoyerGym Tech • iOS &amp; Android Ready</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Top Gamified Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerBrand}>ROYER GYM</Text>
          <Text style={styles.headerSub}>Rohan • Level {level} Athlete 👑</Text>
        </View>
        <View style={styles.badgeRow}>
          <View style={styles.xpBadge}>
            <Text style={styles.xpText}>⚡ {xp} XP</Text>
          </View>
          <View style={styles.streakBadge}>
            <Text style={styles.streakText}>{streak}d 🔥</Text>
          </View>
        </View>
      </View>

      {/* XP Level Progress Bar */}
      <View style={styles.xpBarTrack}>
        <View style={[styles.xpBarFill, { width: `${levelProgress}%` }]} />
      </View>

      {/* ==================== TAB: AI COACH (3D MANNEQUIN + NEON CAROUSEL) ==================== */}
      {tab === 'AI Coach' ? (
        <View style={styles.coachScreen}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.carouselRow}>
            {MANNEQUIN_EXERCISES.map((item, index) => {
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
                    isSelected && {
                      borderColor: '#d946ef',
                      borderWidth: 2,
                      backgroundColor: '#1e1b2e',
                    },
                  ]}
                >
                  <Text style={[styles.carouselIcon, !isSelected && { opacity: 0.45 }]}>🦾</Text>
                  <Text style={[styles.carouselTitle, isSelected && { color: '#f0abfc' }]} numberOfLines={2}>
                    {item.muscleTitle}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.centerStage}>
            <Text style={styles.exMainTitle}>{currentExercise.exerciseName}</Text>
            <Text style={styles.angleHighlight}>📐 {currentExercise.angle}  •  ⏱️ {currentExercise.setsReps}</Text>

            <Mannequin3DAnimator exercise={currentExercise} />

            <View style={styles.marathiTipCard}>
              <Text style={styles.marathiTipText}>💡 {currentExercise.tip}</Text>
            </View>
          </View>

          <View style={styles.bottomActionArea}>
            <TouchableOpacity
              style={[styles.voiceStartBtn, setActive && { backgroundColor: '#22c55e' }]}
              onPress={handleStartVoice}
            >
              <Text style={styles.voiceStartText}>
                {setActive ? '🔊 AI VOICE COACH ACTIVE (+30 XP)...' : '▶ START SET + VOICE GUIDE (+30 XP)'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        /* ==================== OTHER 4 TABS ==================== */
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
                <TouchableOpacity style={styles.neonBtn} onPress={handleCheckIn}>
                  <Text style={styles.neonBtnText}>
                    {checkedInToday ? '✅ Checked-In Today (+50 XP Claimed)' : '📷 Scan QR to Check-In (+50 XP)'}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Daily Gamified Quests */}
              <View style={styles.card}>
                <Text style={styles.cardTitle}>🎯 Daily Fitness Quests</Text>
                <View style={styles.questRow}>
                  <Text style={styles.questText}>{checkedInToday ? '✅' : '⬜'} Gym Biometric Check-In</Text>
                  <Text style={styles.questReward}>+50 XP</Text>
                </View>
                <View style={styles.questRow}>
                  <Text style={styles.questText}>{setActive ? '✅' : '⬜'} Train with AI Voice Coach</Text>
                  <Text style={styles.questReward}>+30 XP</Text>
                </View>
              </View>
            </>
          )}

          {tab === 'Profile' && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>👑 Athlete Profile &amp; Biometric Pass</Text>
              <Text style={styles.workoutFocus}>Rohan Kulkarni • Level {level}</Text>
              <Text style={styles.subText}>Biometric ID: BIO-4821</Text>
              <Text style={styles.subText}>Plan: 3 Months Pro (Valid Till: 18 Mar 2027)</Text>

              <View style={styles.badgesGrid}>
                <View style={styles.achBadge}><Text style={styles.achIcon}>🔥</Text><Text style={styles.achLabel}>18d Streak</Text></View>
                <View style={styles.achBadge}><Text style={styles.achIcon}>🏋️</Text><Text style={styles.achLabel}>100kg Club</Text></View>
                <View style={styles.achBadge}><Text style={styles.achIcon}>⚡</Text><Text style={styles.achLabel}>{xp} XP</Text></View>
              </View>

              <TouchableOpacity style={[styles.neonBtn, { marginTop: 16 }]} onPress={() => setStarted(false)}>
                <Text style={styles.neonBtnText}>Back to Welcome Screen</Text>
              </TouchableOpacity>
            </View>
          )}

          {tab === 'Workout' && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>⏱️ Smart Set Rest Timer</Text>
              <View style={styles.timerBox}>
                <Text style={styles.bigTimer}>{formatTime(timer)}</Text>
                <Text style={styles.subText}>Complete timer to earn +25 XP</Text>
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

              <Text style={[styles.cardTitle, { marginTop: 14 }]}>🥇 RoyerGym Top Athletes</Text>
              <View style={styles.questRow}><Text style={styles.questText}>1. Tejas W. (Level 9)</Text><Text style={styles.questReward}>1,890 XP</Text></View>
              <View style={styles.questRow}><Text style={styles.neonText}>2. Rohan K. (You - Level {level})</Text><Text style={styles.questReward}>{xp} XP</Text></View>
              <View style={styles.questRow}><Text style={styles.questText}>3. Snehal M. (Level 6)</Text><Text style={styles.questReward}>1,320 XP</Text></View>
            </View>
          )}
        </ScrollView>
      )}

      {/* Smooth Touch-Friendly Bottom Navigation Bar (iOS Safe Area & Android Optimized) */}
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
  footerCredit: { color: '#52525b', fontSize: 11, marginTop: 18 },

  container: { flex: 1, backgroundColor: '#09090b', paddingTop: Platform.OS === 'ios' ? 48 : 30 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 18, paddingBottom: 10 },
  headerBrand: { fontSize: 20, fontWeight: '900', color: '#a3e635', letterSpacing: 1 },
  headerSub: { fontSize: 12, color: '#a1a1aa', marginTop: 2 },
  badgeRow: { flexDirection: 'row', gap: 6 },
  xpBadge: { backgroundColor: '#1e1b2e', borderWidth: 1, borderColor: '#c084fc', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 14 },
  xpText: { color: '#e879f9', fontSize: 11, fontWeight: 'bold' },
  streakBadge: { backgroundColor: '#18181b', borderWidth: 1, borderColor: '#f59e0b', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 14 },
  streakText: { color: '#fbbf24', fontSize: 11, fontWeight: 'bold' },
  xpBarTrack: { height: 4, backgroundColor: '#18181b', width: '100%' },
  xpBarFill: { height: 4, backgroundColor: '#a3e635' },

  coachScreen: { flex: 1, paddingBottom: Platform.OS === 'ios' ? 98 : 80, justifyContent: 'space-between' },
  carouselRow: { paddingHorizontal: 16, paddingVertical: 10, alignItems: 'center' },
  carouselCard: { width: 102, height: 76, backgroundColor: '#141417', borderRadius: 16, borderWidth: 1, borderColor: '#27272a', alignItems: 'center', justifyContent: 'center', marginRight: 10, padding: 6 },
  carouselIcon: { fontSize: 20, marginBottom: 3 },
  carouselTitle: { color: '#a1a1aa', fontSize: 10, fontWeight: 'bold', textAlign: 'center' },

  centerStage: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  exMainTitle: { color: '#ffffff', fontSize: 17, fontWeight: '900', textAlign: 'center' },
  angleHighlight: { color: '#facc15', fontSize: 11, fontWeight: 'bold', marginTop: 3, marginBottom: 4 },
  mannequinStage: { alignItems: 'center', justifyContent: 'center' },
  marathiTipCard: { backgroundColor: '#141417', borderWidth: 1, borderColor: '#27272a', borderRadius: 14, padding: 10, width: '100%' },
  marathiTipText: { color: '#e4e4e7', fontSize: 12, lineHeight: 17, textAlign: 'center' },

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

  questRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#09090b', padding: 12, borderRadius: 12, marginBottom: 8 },
  questText: { color: '#e4e4e7', fontSize: 13, fontWeight: '600' },
  questReward: { color: '#a3e635', fontSize: 12, fontWeight: 'bold' },

  badgesGrid: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 },
  achBadge: { width: '31%', backgroundColor: '#09090b', borderWidth: 1, borderColor: '#27272a', borderRadius: 12, padding: 10, alignItems: 'center' },
  achIcon: { fontSize: 22, marginBottom: 4 },
  achLabel: { color: '#d4d4d8', fontSize: 11, fontWeight: 'bold' },

  workoutFocus: { color: '#a3e635', fontSize: 18, fontWeight: '800', marginBottom: 4 },
  subText: { color: '#a1a1aa', fontSize: 12, marginTop: 2 },
  timerBox: { alignItems: 'center', backgroundColor: '#09090b', padding: 20, borderRadius: 16 },
  bigTimer: { color: '#ffffff', fontSize: 48, fontWeight: '900', letterSpacing: 2, marginBottom: 6 },
  vsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 10 },
  photoBox: { width: '42%', height: 100, backgroundColor: '#09090b', borderRadius: 14, borderWidth: 1, borderColor: '#27272a', alignItems: 'center', justifyContent: 'center' },
  vsText: { color: '#a3e635', fontWeight: '900', fontSize: 16 },
  neonText: { color: '#a3e635', fontSize: 13, fontWeight: 'bold', textAlign: 'center' },

  // Raised & Touch-Friendly Bottom Navigation (Avoids iPhone Home Bar overlap!)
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
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
    minWidth: 62,
  },
  navItemActive: {
    backgroundColor: '#1e2914',
  },
  navIcon: {
    fontSize: 17,
    marginBottom: 2,
  },
  navText: {
    color: '#71717a',
    fontSize: 11,
    fontWeight: 'bold',
  },
  navTextActive: {
    color: '#a3e635',
  },
});
