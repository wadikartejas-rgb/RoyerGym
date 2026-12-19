import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar, Alert } from 'react-native';

export default function App() {
  const [started, setStarted] = useState(false);
  const [tab, setTab] = useState<'Home' | 'Workout' | 'Progress' | 'Profile'>('Home');
  const [timer, setTimer] = useState(75); // 01:15 Digital Rest Timer
  const [running, setRunning] = useState(false);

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

  // १. Welcome Screen (Mockup Image 3 & 4 Style)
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
            <Text style={styles.livePillText}>● Live Gym Crowd Meter Active</Text>
          </View>
          <TouchableOpacity style={styles.getStartedBtn} onPress={() => setStarted(true)}>
            <Text style={styles.getStartedText}>GET STARTED  &gt;</Text>
          </TouchableOpacity>
          <Text style={styles.footerCredit}>Powered by RoyerGym Tech • Version 1.0.0</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Top Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerBrand}>ROYER GYM</Text>
          <Text style={styles.headerSub}>Welcome back, Rohan! 👋</Text>
        </View>
        <View style={styles.streakBadge}>
          <Text style={styles.streakText}>18 Days Streak 🔥</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody}>
        {/* TAB 1: HOME */}
        {tab === 'Home' && (
          <>
            {/* Circular Live Gym Crowd Meter (Mockup Image 1 Left) */}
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

            {/* Today's Workout Summary */}
            <View style={styles.card}>
              <View style={styles.rowBetween}>
                <Text style={styles.cardTitle}>Today&apos;s Workout</Text>
                <TouchableOpacity onPress={() => setTab('Workout')}>
                  <Text style={styles.linkText}>Open Logger &gt;</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.workoutFocus}>Chest &amp; Triceps</Text>
              <Text style={styles.subText}>2 of 6 Exercises Done • Est. 45 mins</Text>
            </View>
          </>
        )}

        {/* TAB 2: WORKOUT & DIGITAL TIMER (Mockup Image 1 Right) */}
        {tab === 'Workout' && (
          <>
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

              {/* Big Digital Rest Timer */}
              <View style={styles.timerBox}>
                <Text style={styles.bigTimer}>{formatTime(timer)}</Text>
                <Text style={styles.subText}>Rest Timer • Next: Tricep Pushdown</Text>
                <TouchableOpacity style={styles.neonBtn} onPress={() => setRunning(!running)}>
                  <Text style={styles.neonBtnText}>{running ? '⏸ Pause Timer' : '▶ Start Rest Timer'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}

        {/* TAB 3: PROGRESS */}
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

        {/* TAB 4: PROFILE */}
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

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        {(['Home', 'Workout', 'Progress', 'Profile'] as const).map((item) => (
          <TouchableOpacity key={item} onPress={() => setTab(item)} style={styles.navItem}>
            <Text style={[styles.navText, tab === item && styles.navTextActive]}>{item}</Text>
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
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#111113', borderTopWidth: 1, borderTopColor: '#27272a', paddingVertical: 14, position: 'absolute', bottom: 0, width: '100%' },
  navItem: { alignItems: 'center' },
  navText: { color: '#71717a', fontSize: 13, fontWeight: 'bold' },
  navTextActive: { color: '#a3e635' }
});
