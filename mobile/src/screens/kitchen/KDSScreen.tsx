// src/screens/kitchen/KDSScreen.tsx
import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Platform,
  Dimensions,
  useWindowDimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ScreenOrientation from 'expo-screen-orientation';

// 🎨 COLORES
const COLORS = {
  primary: '#630ED4',
  primaryContainer: '#7C3AED',
  surface: '#F8F9FA',
  onSurface: '#191C1D',
  onSurfaceVariant: '#4A4455',
  onPrimary: '#FFFFFF',
  surfaceContainer: '#EDEEEF',
  surfaceContainerLow: '#F3F4F5',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerHigh: '#E7E8E9',
  outlineVariant: '#CCC3D8',
  amber: '#F59E0B',
  amberLight: '#FEF3C7',
  amberText: '#92400E',
  green: '#16A34A',
  greenLight: '#DCFCE7',
  greenText: '#166534',
};

// 📦 TIPOS
type OrderStatus = 'pendiente' | 'en_preparacion' | 'listo';

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  customization?: string;
  ready?: boolean;
}

interface Order {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  elapsedMinutes: number;
  estimatedMinutes?: number;
  paymentMethod: 'tarjeta' | 'efectivo';
  status: OrderStatus;
  priority?: boolean;
  // ❌ type: 'comedor' | 'para_llevar';  ← ELIMINADO
}

const MOCK_ORDERS: Order[] = [
  {
    id: '1', orderNumber: '#A-242',
    items: [
      { id: '1a', name: 'Chilaquiles Verdes', quantity: 2, customization: 'Extra Crema' },
      { id: '1b', name: 'Café de Olla', quantity: 1 },
    ],
    elapsedMinutes: 2, paymentMethod: 'tarjeta', status: 'pendiente', priority: true,
  },
  {
    id: '2', orderNumber: '#A-243',
    items: [
      { id: '2a', name: 'Baguette Pollo', quantity: 1 },
      { id: '2b', name: 'Jugo Naranja', quantity: 1 },
    ],
    elapsedMinutes: 5, paymentMethod: 'efectivo', status: 'pendiente',
  },
  {
    id: '3', orderNumber: '#A-240',
    items: [
      { id: '3a', name: 'Tacos de Canasta', quantity: 3, ready: true },
      { id: '3b', name: 'Agua de Jamaica', quantity: 1, ready: true },
    ],
    elapsedMinutes: 4, estimatedMinutes: 2, paymentMethod: 'tarjeta', status: 'en_preparacion',
  },
  {
    id: '4', orderNumber: '#A-238',
    items: [
      { id: '4a', name: 'Ensalada César', quantity: 1 },
      { id: '4b', name: 'Té Helado', quantity: 1 },
    ],
    elapsedMinutes: 12, paymentMethod: 'tarjeta', status: 'listo',
  },
];

// 🧮 Breakpoint responsivo
const TABLET_BREAKPOINT = 768;

export default function KDSScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= TABLET_BREAKPOINT;
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [activeTab, setActiveTab] = useState<OrderStatus>('pendiente');
  const [currentTime, setCurrentTime] = useState(new Date());

  // 🔒 Forzar horizontal en tablets
  useEffect(() => {
    (async () => {
      try {
        if (isWide) {
          await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
        } else {
          await ScreenOrientation.unlockAsync();
        }
      } catch (e) {
        console.warn('Orientation lock failed:', e);
      }
    })();
  }, [isWide]);

  // 🕒 Reloj
  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  // 🔧 Handlers
  const handleStartPreparation = (id: string) =>
    setOrders((p) => p.map((o) => (o.id === id ? { ...o, status: 'en_preparacion' } : o)));

  const handleMarkAsReady = (id: string) =>
    setOrders((p) => p.map((o) => (o.id === id ? { ...o, status: 'listo' } : o)));

  const handleRefresh = () => console.log('🔄 Sincronizando con kitchen-service...');
  const handleNotifications = () => console.log('🔔 Notificaciones del sistema');

  // 🧩 Filtros y contadores
  const filteredOrders = activeTab ? orders.filter((o) => o.status === activeTab) : orders;
  const counts = {
    pendiente: orders.filter((o) => o.status === 'pendiente').length,
    en_preparacion: orders.filter((o) => o.status === 'en_preparacion').length,
    listo: orders.filter((o) => o.status === 'listo').length,
  };

  // 🧩 Render: Card de orden (compacta para móvil, estándar para tablet)
  const renderOrderCard = (order: Order, compact = false) => {
    const isInPrep = order.status === 'en_preparacion';
    const isReady = order.status === 'listo';

    return (
      <View key={order.id} style={[styles.orderCard, isReady && styles.orderCardDelivered, compact && styles.orderCardCompact]}>
        <View style={[styles.orderHeader, compact && styles.orderHeaderCompact]}>
          <Text style={[styles.orderNumber, isReady && styles.orderNumberDelivered, compact && styles.orderNumberCompact]}>
            {order.orderNumber}
          </Text>
          <View style={styles.orderBadges}>
            {order.priority && !isReady && (
              <View style={styles.priorityBadge}><Text style={styles.priorityBadgeText}>Prioridad</Text></View>
            )}
            {!isReady && (
              <View style={[styles.paymentBadge, { backgroundColor: order.paymentMethod === 'tarjeta' ? COLORS.greenLight : COLORS.amberLight }]}>
                <Text style={[styles.paymentBadgeText, { color: order.paymentMethod === 'tarjeta' ? COLORS.greenText : COLORS.amberText }]}>
                  {order.paymentMethod === 'tarjeta' ? '💳 Pagado' : '💵 Efectivo'}
                </Text>
              </View>
            )}
            {isReady && <MaterialCommunityIcons name="check-circle" size={20} color={COLORS.green} />}
          </View>
        </View>

        <Text style={[styles.orderMeta, compact && styles.orderMetaCompact]}>
          {isReady ? 'Entregado' : `${order.elapsedMinutes} min • ${order.type === 'comedor' ? 'Comedor' : 'Para llevar'}`}
        </Text>

        <View style={styles.itemsList}>
          {order.items.map((item) => (
            <View key={item.id} style={[styles.itemRow, item.ready && isInPrep && styles.itemRowReady, compact && styles.itemRowCompact]}>
              <Text style={[styles.itemName, compact && styles.itemNameCompact]} numberOfLines={1}>
                {item.quantity}x {item.name}
              </Text>
              {item.customization && <Text style={[styles.itemCustomization, compact && styles.itemCustomizationCompact]}>{item.customization}</Text>}
              {isInPrep && <MaterialCommunityIcons name={item.ready ? 'check-circle' : 'circle-outline'} size={18} color={item.ready ? COLORS.green : COLORS.outlineVariant} />}
            </View>
          ))}
        </View>

        {!isReady && (
          <TouchableOpacity
            style={[styles.actionButton, order.status === 'pendiente' ? styles.actionButtonPending : styles.actionButtonReady]}
            onPress={() => order.status === 'pendiente' ? handleStartPreparation(order.id) : handleMarkAsReady(order.id)}
            activeOpacity={0.85}
          >
            <Text style={order.status === 'pendiente' ? styles.actionButtonTextPending : styles.actionButtonTextReady}>
              {order.status === 'pendiente' ? '▶ Iniciar' : '✅ Listo'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  // 🧩 Layout Tablet: Kanban Horizontal
  if (isWide) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.topBar}>
          <View style={styles.topBarLeft}>
            <Text style={styles.topBarTitle}>Cocina</Text>
            <View style={styles.timeBadge}><Text style={styles.timeBadgeText}>{currentTime.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}</Text></View>
          </View>
          <View style={styles.topBarRight}>
            <View style={styles.systemStatus}><View style={styles.statusDot} /><Text style={styles.statusText}>En línea</Text></View>
            <TouchableOpacity style={styles.iconButton} onPress={handleRefresh}><MaterialCommunityIcons name="refresh" size={24} color={COLORS.primary} /></TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={handleNotifications}><MaterialCommunityIcons name="bell-outline" size={24} color={COLORS.primary} /></TouchableOpacity>
          </View>
        </View>

        <ScrollView horizontal style={styles.kanbanScroll} contentContainerStyle={styles.kanbanPadding} showsHorizontalScrollIndicator={false} snapToInterval={width * 0.33} decelerationRate="fast">
          {(['pendiente', 'en_preparacion', 'listo'] as OrderStatus[]).map((status, i) => {
            const dotColor = status === 'pendiente' ? COLORS.amber : status === 'en_preparacion' ? COLORS.primary : COLORS.green;
            const colOrders = orders.filter((o) => o.status === status);
            return (
              <View key={status} style={styles.column}>
                <View style={styles.columnHeader}>
                  <View style={styles.columnTitle}><View style={[styles.columnDot, { backgroundColor: dotColor }]} /><Text style={styles.columnTitleText}>{status === 'pendiente' ? 'Pendientes' : status === 'en_preparacion' ? 'En preparación' : 'Listos'}</Text></View>
                  <View style={[styles.columnBadge, { backgroundColor: `${dotColor}33` }]}><Text style={[styles.columnBadgeText, { color: dotColor }]}>{counts[status]}</Text></View>
                </View>
                <ScrollView style={styles.columnContent} contentContainerStyle={styles.columnContentPadding} showsVerticalScrollIndicator={false}>
                  {colOrders.map((o) => renderOrderCard(o, false))}
                  {colOrders.length === 0 && <View style={styles.emptyColumn}><MaterialCommunityIcons name="clipboard-outline" size={32} color={COLORS.outlineVariant} /><Text style={styles.emptyColumnText}>Sin órdenes</Text></View>}
                </ScrollView>
              </View>
            );
          })}
        </ScrollView>
        <View style={styles.bgDecoration1} /><View style={styles.bgDecoration2} />
      </SafeAreaView>
    );
  }

  // 🧩 Layout Teléfono: Pestañas + Lista Vertical
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>Cocina</Text>
        <View style={styles.topBarRight}>
          <View style={styles.systemStatus}><View style={styles.statusDot} /><Text style={styles.statusText}>En línea</Text></View>
          <TouchableOpacity style={styles.iconButton} onPress={handleRefresh}><MaterialCommunityIcons name="refresh" size={24} color={COLORS.primary} /></TouchableOpacity>
        </View>
      </View>

      {/* Tabs de estado */}
      <View style={styles.tabBar}>
        {(['pendiente', 'en_preparacion', 'listo'] as OrderStatus[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]} numberOfLines={1}>
              {tab === 'pendiente' ? 'Pendientes' : tab === 'en_preparacion' ? 'Preparando' : 'Listos'}
            </Text>
            <View style={[styles.tabBadge, { backgroundColor: activeTab === tab ? 'rgba(255,255,255,0.2)' : `${COLORS.outlineVariant}4D` }]}>
              <Text style={[styles.tabBadgeText, { color: activeTab === tab ? '#FFF' : COLORS.onSurfaceVariant }]}>{counts[tab]}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.listContent} contentContainerStyle={styles.listPadding} showsVerticalScrollIndicator={false}>
        {filteredOrders.map((o) => renderOrderCard(o, true))}
        {filteredOrders.length === 0 && (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="clipboard-check-outline" size={48} color={COLORS.outlineVariant} />
            <Text style={styles.emptyStateText}>No hay órdenes en {activeTab === 'pendiente' ? 'pendientes' : activeTab === 'en_preparacion' ? 'preparación' : 'listas'}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// 🎨 ESTILOS
const { width: SCREEN_W } = Dimensions.get('window');
const COL_W = SCREEN_W * 0.32;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface },

  /* Top Bar */
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16, backgroundColor: COLORS.surface, borderBottomWidth: 1, borderBottomColor: `${COLORS.outlineVariant}33` },
  topBarLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  topBarTitle: { fontSize: 22, fontWeight: '700', color: COLORS.primary, letterSpacing: -0.5 },
  timeBadge: { backgroundColor: COLORS.surfaceContainer, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  timeBadgeText: { fontSize: 14, fontWeight: '700', color: COLORS.onSurfaceVariant, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  topBarRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  systemStatus: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: COLORS.greenLight, borderRadius: 8 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.green },
  statusText: { fontSize: 12, fontWeight: '700', color: COLORS.greenText },
  iconButton: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },

  /* Kanban (Tablet) */
  kanbanScroll: { flex: 1 },
  kanbanPadding: { paddingHorizontal: 20, paddingVertical: 20, gap: 16 },
  column: { width: COL_W, backgroundColor: COLORS.surface, borderRadius: 16, overflow: 'hidden' },
  columnHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: `${COLORS.outlineVariant}33` },
  columnTitle: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  columnDot: { width: 10, height: 10, borderRadius: 5 },
  columnTitleText: { fontSize: 16, fontWeight: '700', color: COLORS.onSurface },
  columnBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  columnBadgeText: { fontSize: 12, fontWeight: '700' },
  columnContent: { flex: 1 },
  columnContentPadding: { padding: 12, gap: 12 },
  emptyColumn: { alignItems: 'center', justifyContent: 'center', paddingVertical: 32, gap: 8 },
  emptyColumnText: { fontSize: 14, color: COLORS.onSurfaceVariant, textAlign: 'center' },

  /* Tabs (Phone) */
  tabBar: { flexDirection: 'row', backgroundColor: COLORS.surface, borderBottomWidth: 1, borderBottomColor: `${COLORS.outlineVariant}33` },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center', gap: 4 },
  tabActive: { backgroundColor: COLORS.primary },
  tabText: { fontSize: 13, fontWeight: '600', color: COLORS.onSurfaceVariant },
  tabTextActive: { color: COLORS.onPrimary },
  tabBadge: { paddingHorizontal: 6, paddingVertical: 1, borderRadius: 4 },
  tabBadgeText: { fontSize: 10, fontWeight: '700' },

  /* Order Cards */
  orderCard: { backgroundColor: COLORS.surfaceContainerLowest, borderRadius: 14, padding: 16, borderLeftWidth: 4, shadowColor: COLORS.onSurface, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 4, marginBottom: 12 },
  orderCardCompact: { padding: 12, marginBottom: 10, borderLeftWidth: 3 },
  orderCardDelivered: { opacity: 0.65 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  orderHeaderCompact: { marginBottom: 6 },
  orderNumber: { fontSize: 22, fontWeight: '700', color: COLORS.onSurface, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  orderNumberCompact: { fontSize: 18, marginBottom: 2 },
  orderNumberDelivered: { color: COLORS.green, textDecorationLine: 'line-through' },
  orderBadges: { alignItems: 'flex-end', gap: 4 },
  priorityBadge: { backgroundColor: COLORS.surfaceContainerHigh, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  priorityBadgeText: { fontSize: 9, fontWeight: '700', color: COLORS.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 0.5 },
  paymentBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  paymentBadgeText: { fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  orderMeta: { fontSize: 12, color: COLORS.onSurfaceVariant, marginBottom: 10 },
  orderMetaCompact: { fontSize: 11, marginBottom: 6 },
  itemsList: { gap: 8, marginBottom: 14 },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6 },
  itemRowCompact: { paddingVertical: 4, paddingHorizontal: 8 },
  itemRowReady: { backgroundColor: COLORS.surfaceContainerLow, borderLeftWidth: 3, borderLeftColor: COLORS.primaryContainer },
  itemName: { fontSize: 15, fontWeight: '600', color: COLORS.onSurface, flex: 1, marginRight: 8 },
  itemNameCompact: { fontSize: 13 },
  itemCustomization: { fontSize: 12, color: COLORS.onSurfaceVariant, fontStyle: 'italic' },
  itemCustomizationCompact: { fontSize: 11 },

  /* Action Buttons */
  actionButton: { paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  actionButtonPending: { backgroundColor: `${COLORS.primary}1A` },
  actionButtonReady: { backgroundColor: COLORS.primary },
  actionButtonTextPending: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  actionButtonTextReady: { fontSize: 15, fontWeight: '700', color: COLORS.onPrimary },

  /* Empty State (Phone) */
  listContent: { flex: 1 },
  listPadding: { padding: 16 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 48, gap: 12 },
  emptyStateText: { fontSize: 15, color: COLORS.onSurfaceVariant, textAlign: 'center', paddingHorizontal: 24 },

  /* Decorations */
  bgDecoration1: { position: 'absolute', top: '15%', right: -40, width: 320, height: 320, backgroundColor: `${COLORS.primary}05`, borderRadius: 9999 },
  bgDecoration2: { position: 'absolute', bottom: '10%', left: '15%', width: 220, height: 220, backgroundColor: `${COLORS.primary}05`, borderRadius: 9999 },
});