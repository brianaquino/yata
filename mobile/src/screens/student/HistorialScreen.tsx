// src/screens/student/HistorialScreen.tsx
import React from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView, Platform, TouchableOpacity
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const COLORS = {
  primary: '#630ED4',
  surface: '#F8F9FA',
  onSurface: '#191C1D',
  onSurfaceVariant: '#4A4455',
  surfaceContainerLowest: '#FFFFFF',
  outlineVariant: '#CCC3D8',
  green: '#16A34A',
  red: '#BA1A1A',
};

interface OrderHistory {
  id: string;
  orderNumber: string;
  date: string;
  time: string;
  status: 'completado' | 'cancelado';
  itemsCount: number;
  total: number;
}

const MOCK_HISTORY: OrderHistory[] = [
  { id: '1', orderNumber: '#A-042', date: 'Hoy', time: '12:42', status: 'completado', itemsCount: 2, total: 75.00 },
  { id: '2', orderNumber: '#A-038', date: 'Ayer', time: '09:15', status: 'completado', itemsCount: 1, total: 32.00 },
  { id: '3', orderNumber: '#A-025', date: '12 May', time: '14:10', status: 'cancelado', itemsCount: 3, total: 120.00 },
  { id: '4', orderNumber: '#A-018', date: '10 May', time: '11:30', status: 'completado', itemsCount: 2, total: 89.00 },
];

export default function HistorialScreen() {
  const navigation = useNavigation<any>();

  const statusConfig = {
    completado: { bg: `${COLORS.green}1A`, text: COLORS.green, label: 'Completado' },
    cancelado: { bg: `${COLORS.red}1A`, text: COLORS.red, label: 'Cancelado' },
  };

  const renderOrderCard = (order: OrderHistory) => {
    const status = statusConfig[order.status];
    return (
      <View key={order.id} style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <Text style={styles.orderNumber}>{order.orderNumber}</Text>
          <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
            <Text style={[styles.statusText, { color: status.text }]}>{status.label}</Text>
          </View>
        </View>
        <View style={styles.orderMeta}>
          <Text style={styles.metaText}>📅 {order.date} • 🕒 {order.time}</Text>
          <Text style={styles.metaText}>📦 {order.itemsCount} productos</Text>
        </View>
        <View style={styles.orderFooter}>
          <Text style={styles.orderTotal}>${order.total.toFixed(2)}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.onSurface} />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Historial de Pedidos</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentPadding} showsVerticalScrollIndicator={false}>
        <Text style={styles.headerSubtitle}>Revisa tus pedidos anteriores</Text>
        <View style={styles.historyList}>
          {MOCK_HISTORY.map(renderOrderCard)}
        </View>
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16, backgroundColor: COLORS.surface, gap: 12 },
  backButton: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  topBarTitle: { fontSize: 20, fontWeight: '700', color: COLORS.primary, letterSpacing: -0.5 },
  content: { flex: 1 },
  contentPadding: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 24 },
  headerSubtitle: { fontSize: 14, color: COLORS.onSurfaceVariant, marginBottom: 24, textAlign: 'center' },
  historyList: { gap: 16 },
  orderCard: { backgroundColor: COLORS.surfaceContainerLowest, borderRadius: 16, padding: 20, shadowColor: COLORS.onSurface, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.06, shadowRadius: 16, elevation: 4 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  orderNumber: { fontSize: 20, fontWeight: '700', color: COLORS.onSurface, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  orderMeta: { gap: 4, marginBottom: 16 },
  metaText: { fontSize: 13, color: COLORS.onSurfaceVariant },
  orderFooter: { borderTopWidth: 1, borderTopColor: `${COLORS.outlineVariant}33`, paddingTop: 12 },
  orderTotal: { fontSize: 20, fontWeight: '700', color: COLORS.primary, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  bottomSpacer: { height: 24 },
});