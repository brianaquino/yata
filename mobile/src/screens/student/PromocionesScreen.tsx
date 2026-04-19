// src/screens/student/PromocionesScreen.tsx
import React from 'react';
import {
  View, Text, Image, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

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
  green: '#16A34A',
  orange: '#EA580C',
};

interface Promo {
  id: string;
  title: string;
  description: string;
  discount: string;
  validUntil: string;
  image: string;
  code?: string;
}

const MOCK_PROMOS: Promo[] = [
  {
    id: '1', title: '2x1 en Cafés', description: 'Aplica en cualquier café de especialidad antes de las 10:00 AM.',
    discount: '2x1', validUntil: 'Válido hoy hasta 10:00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzeiiZMnHY9bz0GqdRSkekrDzrEjtax09A5EEcWwFg1ggZ6yGDlSz3e3lipVHC_OJ0doItPO17gez_fsAzb4y-gyGiObOZphzRCEY_rYQ8fOU603wHY7h1ixaHkGGXWoLT5IgTiTrgDFdtg7GASJIpvIuP8Oo4u85VLFMCC6m1WfSmlh9Ynfo4Xfmb76AP2YAOfwdc-FCRoUUOOOOzBcRIXQTXg_s-aP8ZNPFf4Xm83FZCovglE1cY2oBnRasciU3GtMR8g11dTCM', code: 'CAFE2X1'
  },
  {
    id: '2', title: 'Chilaquiles + Bebida', description: 'Combo de desayuno completo con descuento especial.',
    discount: '-15%', validUntil: 'Válido toda la semana', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxoj5Mk9NmVlotomRnJ6mTaZk_aJ2WduuAe0ZFAvUqpxhTZzfRTc7omWIPNaLVZ0qzo2LgA4eJxuGTJvc4tPWBSp_oOHxIOzByJjbYh36f6AVgEUG0uU4LMondGDcvlvSsuYhgmQ8XDKmVz6kJPPSXtVzZ_tlCdlmv-vtDbrVpYViGWO9qm9gWB56gM6rOIc6agz8JzmgNr02NE_1CBq3FLfr9OiMx-BfUExi73qtTDmzRoESkALbAGqrvGQbdMgLkkSTfJyeND8E'
  },
  {
    id: '3', title: 'Postre Gratis', description: 'Con compras mayores a $100, recibe un postre de cortesía.',
    discount: 'GRATIS', validUntil: 'Válido hoy', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVH8N0IBzjsY6BVs32DbN2QNRcFROedd3bieFOf2SE2DMg5pmt_T0-uqAc45V6z5aJeP5DMUBD4fHqnX7S1ScyBqcV-_1luoW9tWDPFgQXOoHyp_Vr9WnDrsk_zjEhB4zPYHvd6xyvmpn5J_onv5LQ4m1ubMzc3aX_PwRTkds7fmtoW0nhD5zTIIA-ck1a2z-FbuBnH0688Pw4DaNj3ltoXn37b6CSQpFK_-G1VwKghDxVUA_9ZecCKctHhjHuSuiDVsGIIeoDQ34', code: 'POSTRE100'
  }
];

export default function PromocionesScreen() {
  const navigation = useNavigation<any>();

  const handleGoBack = () => navigation.goBack();
  const handleUsePromo = (promo: Promo) => {
    console.log('🎁 Usar promoción:', promo.title);
    // TODO: Aplicar código o redirigir al producto correspondiente
    navigation.navigate('Menu');
  };

  const renderPromoCard = (promo: Promo) => (
    <View key={promo.id} style={styles.promoCard}>
      <Image source={{ uri: promo.image }} style={styles.promoImage} resizeMode="cover" />
      <View style={styles.discountBadge}>
        <Text style={styles.discountText}>{promo.discount}</Text>
      </View>
      
      <View style={styles.promoContent}>
        <Text style={styles.promoTitle}>{promo.title}</Text>
        <Text style={styles.promoDesc} numberOfLines={2}>{promo.description}</Text>
        <View style={styles.promoFooter}>
          <Text style={styles.promoValidity}>{promo.validUntil}</Text>
          <TouchableOpacity style={styles.promoButton} onPress={() => handleUsePromo(promo)} activeOpacity={0.8}>
            <LinearGradient colors={[COLORS.primary, COLORS.primaryContainer]} style={styles.promoGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
              <Text style={styles.promoButtonText}>Usar</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.onSurface} />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Promociones</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentPadding} showsVerticalScrollIndicator={false}>
        <Text style={styles.headerSubtitle}>Aprovecha las ofertas exclusivas para estudiantes</Text>
        <View style={styles.promoList}>
          {MOCK_PROMOS.map(renderPromoCard)}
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
  promoList: { gap: 20 },
  promoCard: { backgroundColor: COLORS.surfaceContainerLowest, borderRadius: 20, overflow: 'hidden', shadowColor: COLORS.onSurface, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 16, elevation: 4 },
  promoImage: { width: '100%', height: 140 },
  discountBadge: { position: 'absolute', top: 12, right: 12, backgroundColor: `${COLORS.orange}E6`, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  discountText: { fontSize: 12, fontWeight: '700', color: COLORS.onPrimary, textTransform: 'uppercase', letterSpacing: 0.5 },
  promoContent: { padding: 16 },
  promoTitle: { fontSize: 18, fontWeight: '700', color: COLORS.onSurface, marginBottom: 4 },
  promoDesc: { fontSize: 14, color: COLORS.onSurfaceVariant, lineHeight: 20, marginBottom: 16 },
  promoFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  promoValidity: { fontSize: 12, fontWeight: '500', color: COLORS.onSurfaceVariant, opacity: 0.8 },
  promoButton: { borderRadius: 12, overflow: 'hidden' },
  promoGradient: { paddingVertical: 8, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center' },
  promoButtonText: { fontSize: 14, fontWeight: '700', color: COLORS.onPrimary },
  bottomSpacer: { height: 24 },
});