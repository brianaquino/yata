// src/screens/student/CarritoScreen.tsx
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useCartStore } from '../../store/useCartStore'; // ✅ IMPORTAR STORE

// 🎨 COLORES
const COLORS = {
  primary: '#630ED4',
  primaryContainer: '#7C3AED',
  secondary: '#712EDD',
  surface: '#F8F9FA',
  onSurface: '#191C1D',
  onSurfaceVariant: '#4A4455',
  onPrimary: '#FFFFFF',
  surfaceContainer: '#EDEEEF',
  surfaceContainerLow: '#F3F4F5',
  surfaceContainerLowest: '#FFFFFF',
  outlineVariant: '#CCC3D8',
  error: '#BA1A1A',
  errorContainer: '#FFDAD6',
};

// 👤 DATOS MOCK (solo para avatar)
const MOCK_USER = {
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiYbhjc1ns6Gfj8vCeUZPMB6xaUKfR7SnTIWROs4R250zdzJFjxKbOstCxmIxtqfFW-Q68A_0Z8Dd-DxLC_tzZX1xghG89-rDFlTCyvrs4eJXPce03H6nXuYFrECdk7h4Vg7EO4vk8UlNWnOvvGl-jL5NHOY3VojOjIjB4sVBDq874u15B_trXCM-gvuLKLKYiMUFR76UzxXdzuXYwtBH-TqBN4LRbHAt0llbARV5THGqeC82Lb2dDJOYjbBO2i7_Yy9ymlp_-X_k',
};

const SERVICE_FEE = 0.00;
const ESTIMATED_TIME = '12 - 15 mins';

export default function CarritoScreen() {
  const navigation = useNavigation<any>();
  
  // 🛒 Zustand selectors
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const total = useCartStore((state) => state.total());

  // 🔧 HANDLERS
  const handleGoBack = () => navigation.goBack();
  const handleNotification = () => console.log('🔔 Ver notificaciones');

  const handleRemoveItem = (itemId: string) => {
    removeItem(itemId);
    console.log('🗑️ Item eliminado:', itemId);
  };

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      Alert.alert('Eliminar producto', '¿Quieres quitar este producto del carrito?', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: () => removeItem(itemId) },
      ]);
      return;
    }
    updateQuantity(itemId, newQuantity);
  };

  const handleProceedToCheckout = () => {
    if (items.length === 0) {
      Alert.alert('Carrito vacío', 'Agrega al menos un producto para continuar.');
      return;
    }
    console.log('💳 Navegando a Checkout con total:', total);
    navigation.navigate('Checkout', { total });
  };

  const handleClearCart = () => {
    Alert.alert('Vaciar carrito', '¿Eliminar todos los productos?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Vaciar', style: 'destructive', onPress: clearCart },
    ]);
  };

  // 🧩 RENDER: Item del carrito (Actualizado)
const renderCartItem = (item: any) => (
  <View key={item.id} style={styles.cartItem}>
    <Image source={{ uri: item.image || 'https://via.placeholder.com/96' }} style={styles.itemImage} resizeMode="cover" />
    <View style={styles.itemContent}>
      <View style={styles.itemHeader}>
        <View>
          <Text style={styles.itemName}>{item.name}</Text>
          {item.customization && <Text style={styles.itemCustomization}>📝 {item.customization}</Text>}
          
          {/* ✅ Desglose de extras */}
          {item.extras && item.extras.length > 0 && (
            <View style={styles.extrasRow}>
              {item.extras.map((extra: string, idx: number) => (
                <Text key={idx} style={styles.extraTag}>+ {extra}</Text>
              ))}
            </View>
          )}
        </View>
        <TouchableOpacity style={styles.deleteButton} onPress={() => handleRemoveItem(item.id)}>
          <MaterialCommunityIcons name="delete-outline" size={20} color={COLORS.error} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.itemFooter}>
        <View>
          <Text style={styles.unitPriceLabel}>${item.price.toFixed(2)} c/u</Text>
          <Text style={styles.lineTotal}>Línea: ${(item.price * item.quantity).toFixed(2)}</Text>
        </View>
        <View style={styles.quantityControl}>
          <TouchableOpacity style={styles.quantityButton} onPress={() => handleUpdateQuantity(item.id, item.quantity - 1)}>
            <MaterialCommunityIcons name="minus" size={18} color={COLORS.primary} />
          </TouchableOpacity>
          <Text style={styles.quantityValue}>{item.quantity}</Text>
          <TouchableOpacity style={styles.quantityButton} onPress={() => handleUpdateQuantity(item.id, item.quantity + 1)}>
            <MaterialCommunityIcons name="plus" size={18} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </View>
);

  const renderEmptyCart = () => (
    <View style={styles.emptyCart}>
      <MaterialCommunityIcons name="cart-outline" size={64} color={COLORS.onSurfaceVariant} />
      <Text style={styles.emptyCartTitle}>Tu carrito está vacío</Text>
      <Text style={styles.emptyCartSubtitle}>Agrega productos del menú para comenzar tu pedido</Text>
      <TouchableOpacity style={styles.emptyCartButton} onPress={handleGoBack}>
        <Text style={styles.emptyCartButtonText}>Ver menú</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      
      {/* ── TOP APP BAR ── */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <TouchableOpacity style={styles.iconButton} onPress={handleGoBack}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.onSurface} />
          </TouchableOpacity>
          <Text style={styles.topBarTitle}>Mi Carrito</Text>
        </View>
        <View style={styles.topBarRight}>
          {items.length > 0 && (
            <TouchableOpacity style={styles.clearButton} onPress={handleClearCart}>
              <Text style={styles.clearButtonText}>Vaciar</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.iconButton} onPress={handleNotification}>
            <MaterialCommunityIcons name="bell-outline" size={24} color={COLORS.onSurface} />
          </TouchableOpacity>
          <Image source={{ uri: MOCK_USER.avatar }} style={styles.avatar} />
        </View>
      </View>

      {/* ── CONTENIDO ── */}
      <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollPadding}>
        {items.length > 0 ? (
          <View style={styles.cartList}>{items.map(renderCartItem)}</View>
        ) : (
          renderEmptyCart()
        )}

        {items.length > 0 && (
          <>
            <View style={styles.editorialQuote}>
              <Text style={styles.quoteText}>"El combustible perfecto para tu próxima clase."</Text>
            </View>

            <View style={styles.summarySection}>
              <Text style={styles.summaryTitle}>Resumen de compra</Text>
              <View style={styles.summaryCard}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Subtotal</Text>
                  <Text style={styles.summaryValue}>${(total - SERVICE_FEE).toFixed(2)}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Cargo por servicio</Text>
                  <Text style={styles.summaryValue}>${SERVICE_FEE.toFixed(2)}</Text>
                </View>
                <View style={[styles.summaryRow, styles.totalRow]}>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
                </View>
              </View>

              <View style={styles.infoCard}>
                <MaterialCommunityIcons name="clock-outline" size={16} color={COLORS.secondary} />
                <Text style={styles.infoText}>
                  Tiempo estimado de preparación: <Text style={styles.infoTextBold}>{ESTIMATED_TIME}</Text>
                </Text>
              </View>
            </View>
          </>
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* ── BOTÓN FIJO: CONTINUAR AL PAGO ── */}
      {items.length > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.checkoutButton} onPress={handleProceedToCheckout} activeOpacity={0.9}>
            <LinearGradient colors={[COLORS.primary, COLORS.primaryContainer]} style={styles.checkoutGradient}>
              <Text style={styles.checkoutButtonText}>Continuar al pago</Text>
              <MaterialCommunityIcons name="arrow-right" size={20} color={COLORS.onPrimary} />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

// 🎨 ESTILOS
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16, backgroundColor: COLORS.surface },
  topBarLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  topBarTitle: { fontSize: 20, fontWeight: '700', color: COLORS.primary, letterSpacing: -0.5 },
  topBarRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconButton: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  clearButton: { paddingHorizontal: 12, paddingVertical: 6 },
  clearButtonText: { fontSize: 12, fontWeight: '600', color: COLORS.error },
  avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.surfaceContainer },
  scrollContent: { flex: 1 },
  scrollPadding: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 120 },
  cartList: { gap: 16 },
  cartItem: { flexDirection: 'row', gap: 16, backgroundColor: COLORS.surfaceContainerLowest, borderRadius: 16, padding: 16, shadowColor: COLORS.onSurface, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.06, shadowRadius: 24, elevation: 4 },
  itemImage: { width: 96, height: 96, borderRadius: 12 },
  itemContent: { flex: 1, justifyContent: 'space-between' },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  itemName: { fontSize: 18, fontWeight: '700', color: COLORS.onSurface },
  itemCustomization: { fontSize: 14, color: COLORS.onSurfaceVariant, opacity: 0.8, marginTop: 2 },
  itemExtras: { fontSize: 12, color: COLORS.primary, marginTop: 2, fontStyle: 'italic' },
  deleteButton: { padding: 4 },
  itemFooter: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 8,
  flexWrap: 'wrap', // ✅ Permite que los elementos bajen si no caben
  gap: 8, // ✅ Espacio consistente entre elementos
  }, 
  itemPrice: {
  fontSize: 16, // ✅ Ajustado para equilibrar con quantityControl
  fontWeight: '500',
  color: COLORS.primary,
  fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  flexShrink: 1, // ✅ Permite que el precio se comprima si es necesario
  },  
  quantityControl: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: COLORS.surfaceContainer,
  borderRadius: 9999,
  paddingHorizontal: 4, // ✅ Reducido de 8 a 4 para más espacio
  paddingVertical: 2,   // ✅ Reducido para altura compacta
  gap: 12,
  flexShrink: 0,        // ✅ Evita que se comprima
  minWidth: 90,         // ✅ Ancho mínimo garantizado
  },  
  quantityButton: {
  width: 28,  // ✅ Ligeramente más pequeño
  height: 28,
  borderRadius: 14,
  alignItems: 'center',
  justifyContent: 'center',
  },  
  quantityValue: {
  fontSize: 14, // ✅ Ligeramente más pequeño para caber mejor
  fontWeight: '600',
  color: COLORS.onSurface,
  fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  minWidth: 20, // ✅ Espacio mínimo para el número
  textAlign: 'center',
  },  
  emptyCart: { alignItems: 'center', justifyContent: 'center', paddingVertical: 64, gap: 16 },
  emptyCartTitle: { fontSize: 18, fontWeight: '700', color: COLORS.onSurface },
  emptyCartSubtitle: { fontSize: 14, color: COLORS.onSurfaceVariant, textAlign: 'center' },
  emptyCartButton: { paddingHorizontal: 24, paddingVertical: 12, backgroundColor: COLORS.primary, borderRadius: 12 },
  emptyCartButtonText: { fontSize: 14, fontWeight: '600', color: COLORS.onPrimary },
  editorialQuote: { paddingVertical: 32, paddingHorizontal: 16, alignItems: 'center' },
  quoteText: { fontSize: 16, fontStyle: 'italic', color: COLORS.onSurfaceVariant, fontWeight: '300', textAlign: 'center' },
  summarySection: { marginTop: 8, gap: 16 },
  summaryTitle: { fontSize: 18, fontWeight: '700', color: COLORS.onSurface, paddingHorizontal: 2 },
  summaryCard: { backgroundColor: COLORS.surfaceContainerLow, borderRadius: 16, padding: 24, gap: 12 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  summaryLabel: { fontSize: 14, color: COLORS.onSurfaceVariant },
  summaryValue: { fontSize: 14, color: COLORS.onSurface, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  totalRow: { paddingTop: 12, marginTop: 12, borderTopWidth: 1, borderTopColor: `${COLORS.outlineVariant}33` },
  totalLabel: { fontSize: 18, fontWeight: '700', color: COLORS.onSurface },
  totalValue: { fontSize: 20, fontWeight: '700', color: COLORS.primary, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  infoCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: `${COLORS.secondary}0D`, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12 },
  infoText: { fontSize: 12, color: COLORS.onSurfaceVariant, flex: 1 },
  infoTextBold: { fontWeight: '700', color: COLORS.onSurface },
  bottomSpacer: { height: 24 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 24, backgroundColor: COLORS.surfaceContainerLowest, shadowColor: COLORS.onSurface, shadowOffset: { width: 0, height: -8 }, shadowOpacity: 0.06, shadowRadius: 24, elevation: 8 },
  checkoutButton: { borderRadius: 16, overflow: 'hidden' },
  checkoutGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16, paddingHorizontal: 24 },
  checkoutButtonText: { fontSize: 18, fontWeight: '700', color: COLORS.onPrimary },
    extrasRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 4 },
  extraTag: {
    fontSize: 11,
    fontWeight: '500',
    color: COLORS.primary,
    backgroundColor: `${COLORS.primary}15`,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  unitPriceLabel: { fontSize: 12, color: COLORS.onSurfaceVariant, marginBottom: 2 },
  lineTotal: { fontSize: 16, fontWeight: '700', color: COLORS.primary, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
});