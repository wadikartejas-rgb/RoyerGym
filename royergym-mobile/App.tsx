import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Alert } from 'react-native';

export default function App() {
  const [crowdCount, setCrowdCount] = useState(14);
  const [timer, setTimer] = useState(60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Rest Timer (सेट पूर्ण झाल्यावर ६० सेकंद विश्रांती काउंटडाउन)
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else if (timer === 0) {
      setIsTimerRunning(false);
      setTimer(60);
      Alert.alert('Rest Complete! 🔥', 'पुढचा सेट सुरू करा — You got this!');
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timer]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Top Brand Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brandTitle}>ROYER GYM</Text>
            <Text style={styles.welcomeText}>Welcome back, Rohan! 🔥</Text>
          </View>
          <View style={styles.streakBadge}>
            <Text style={styles.streakText}>🔥 15 Days</Text>
          </View>
        </View>

        {/* Membership Status Card */}
        <View style={styles.membershipCard}>
          <View>
            <Text style={styles.cardLabel}>MEMBERSHIP STATUS</Text>
            <Text style={styles.planName}>3 Months Transformation</Text>
            <Text style={styles.expiryText}>Valid till: 18 Mar 2027 (Active)</Text>
          </View>
          <TouchableOpacity 
            style={styles.qrButton}
            onPress={() => Alert.alert('Biometric & QR ID: BIO-4821', 'गेटवर हा कोड दाखवा किंवा बोट लावा.')}
          >
            <Text style={styles.qrButtonText}>QR Pass</Text>
          </TouchableOpacity>
        </View>

        {/* Live Crowd Meter */}
        <View style={styles.crowdCard}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>📊 Live Gym Crowd Meter</Text>
            <Text style={styles.liveTag}>● LIVE</Text>
          </View>
          <Text style={styles.crowdNumber}>{crowdCount} Members Inside</Text>
          <Text style={styles.crowdSubtext}>कमी गर्दी (Low Crowd) — व्यायामासाठी सर्वोत्तम वेळ! 🟢</Text>
        </View>

        {/* Today's Workout & Motivation */}
        <View style={styles.workoutCard}>
          <Text style={styles.sectionTitle}>💪 Today&apos;s Set: Chest & Triceps</Text>
          <Text style={styles.motivationQuote}>
            &quot;सातत्य (Consistency) हेच यशाचे गुपित आहे. आजचा सेट पूर्ण करा!&quot;
          </Text>

          <View style={styles.exerciseItem}>
            <Text style={styles.exerciseName}>1. Flat Barbell Bench Press</Text>
            <Text style={styles.exerciseSets}>4 Sets × 12 Reps</Text>
          </View>
          <View style={styles.exerciseItem}>
            <Text style={styles.exerciseName}>2. Incline Dumbbell Press</Text>
            <Text style={styles.exerciseSets}>3 Sets × 12 Reps</Text>
          </View>
          <View style={styles.exerciseItem}>
            <Text style={styles.exerciseName}>3. Cable Tricep Pushdown</Text>
            <Text style={styles.exerciseSets}>4 Sets × 15 Reps</Text>
          </View>

          {/* Interactive Auto Rest Timer */}
          <TouchableOpacity 
            style={styles.timerButton}
            onPress={() => setIsTimerRunning(!isTimerRunning)}
          >
            <Text style={styles.timerButtonText}>
              {isTimerRunning ? `⏱️ Resting: ${timer}s (Tap to Pause)` : '⏱️ Start 60s Set Rest Timer'}
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#09090b' },
  scrollContent: { padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, marginTop: 10 },
  brandTitle: { fontSize: 26, fontWeight: '900', color: '#a3e635', letterSpacing: 1.5 },
  welcomeText: { fontSize: 15, color: '#a1a1aa', marginTop: 2 },
  streakBadge: { backgroundColor: '#27272a', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#f59e0b' },
  streakText: { color: '#fbbf24', fontWeight: 'bold', fontSize: 13 },
  membershipCard: { backgroundColor: '#18181b', padding: 18, borderRadius: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#27272a', marginBottom: 16 },
  cardLabel: { color: '#a3e635', fontSize: 11, fontWeight: 'bold', letterSpacing: 1 },
  planName: { color: '#ffffff', fontSize: 18, fontWeight: 'bold', marginTop: 4 },
  expiryText: { color: '#34d399', fontSize: 12, marginTop: 4 },
  qrButton: { backgroundColor: '#a3e635', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
  qrButtonText: { color: '#000000', fontWeight: 'bold', fontSize: 14 },
  crowdCard: { backgroundColor: '#18181b', padding: 18, borderRadius: 16, borderWidth: 1, borderColor: '#3f6212', marginBottom: 16 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: '#ffffff', fontSize: 17, fontWeight: 'bold' },
  liveTag: { color: '#a3e635', fontSize: 12, fontWeight: 'bold' },
  crowdNumber: { color: '#a3e635', fontSize: 28, fontWeight: '900', marginTop: 8 },
  crowdSubtext: { color: '#d4d4d8', fontSize: 13, marginTop: 4 },
  workoutCard: { backgroundColor: '#18181b', padding: 18, borderRadius: 16, borderWidth: 1, borderColor: '#27272a' },
  motivationQuote: { color: '#a1a1aa', fontSize: 13, fontStyle: 'italic', marginTop: 6, marginBottom: 16 },
  exerciseItem: { backgroundColor: '#09090b', padding: 14, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, borderWidth: 1, borderColor: '#27272a' },
  exerciseName: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
  exerciseSets: { color: '#a3e635', fontSize: 13, fontWeight: 'bold' },
  timerButton: { backgroundColor: '#a3e635', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  timerButtonText: { color: '#000000', fontWeight: '900', fontSize: 15 }
});
