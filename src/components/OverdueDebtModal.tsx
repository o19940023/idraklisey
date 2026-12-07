import React, { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface OverdueDebtItem {
  student_id: number;
  student_name: string;
  contract_type: 'tuition' | 'service' | 'club' | string;
  category_label: string;
  period: string;
  due_date?: string;
  due_amount: number;
  original_amount: number;
  paid_amount: number;
  is_partial: boolean;
}

export interface OverdueDebtChildGroup {
  student_id: number;
  student_name: string;
  total_overdue: number;
  tuition_overdue: number;
  service_overdue: number;
  club_overdue: number;
  items: OverdueDebtItem[];
}

export interface OverdueDebtPayload {
  has_overdue: boolean;
  total_overdue: number;
  tuition_overdue: number;
  service_overdue: number;
  club_overdue: number;
  children_count?: number;
  by_child?: OverdueDebtChildGroup[];
  items?: OverdueDebtItem[];
  contracts_url?: string;
}

interface OverdueDebtModalProps {
  visible: boolean;
  data: OverdueDebtPayload | null;
  onAcknowledge: (redirectUrl?: string | null) => void;
}

const fmtAzn = (val: number) => `${Number(val || 0).toFixed(2)} AZN`;

export function OverdueDebtModal({ visible, data, onAcknowledge }: OverdueDebtModalProps) {
  const [submitting, setSubmitting] = useState(false);

  if (!visible || !data || !data.has_overdue) {
    return null;
  }

  const childrenGroups: OverdueDebtChildGroup[] =
    Array.isArray(data.by_child) && data.by_child.length > 0
      ? data.by_child
      : [
          {
            student_id: 0,
            student_name: data.items?.[0]?.student_name || 'Övlad',
            total_overdue: data.total_overdue,
            tuition_overdue: data.tuition_overdue,
            service_overdue: data.service_overdue,
            club_overdue: data.club_overdue,
            items: data.items || [],
          },
        ];

  const isMultiChild = childrenGroups.length > 1;

  const handlePress = (redirectUrl?: string | null) => {
    if (submitting) return;
    setSubmitting(true);
    onAcknowledge(redirectUrl);
    setTimeout(() => setSubmitting(false), 600);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      presentationStyle="overFullScreen"
      onRequestClose={() => {
        // Must explicitly tap "Aydındır, məlumatlandım"
      }}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          {/* Compact Red Executive Header */}
          <View style={styles.header}>
            <View style={styles.headerTopRow}>
              <View style={styles.iconCircle}>
                <Ionicons name="warning" size={18} color="#FFFFFF" />
              </View>
              <View style={styles.headerTextWrap}>
                <Text style={styles.headerTitle}>Gecikmiş Ödəniş Bildirişi</Text>
                <Text style={styles.headerSub}>
                  {isMultiChild
                    ? `${childrenGroups.length} övlad üzrə gecikən borc var`
                    : childrenGroups[0]?.student_name || 'Gecikən borc məbləğini nəzərdən keçirin'}
                </Text>
              </View>
            </View>

            <View style={styles.totalBar}>
              <Text style={styles.totalLabel}>
                {isMultiChild ? 'Cəmi gecikən borc (hamısı)' : 'Cəmi gecikən borc'}
              </Text>
              <Text style={styles.totalValue}>{fmtAzn(data.total_overdue)}</Text>
            </View>
          </View>

          {/* Scrollable Body (Supports 1 or 2+ children cleanly) */}
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator
            bounces
          >
            {childrenGroups.map((group, gIdx) => (
              <View key={`${group.student_id}-${gIdx}`} style={isMultiChild ? styles.childBlock : undefined}>
                {isMultiChild && (
                  <View style={styles.childHeader}>
                    <View style={styles.childHeaderLeft}>
                      <Ionicons name="school" size={14} color="#1D4ED8" />
                      <Text style={styles.childName} numberOfLines={1}>
                        {group.student_name}
                      </Text>
                    </View>
                    <View style={styles.childSubtotalPill}>
                      <Text style={styles.childSubtotalText}>{fmtAzn(group.total_overdue)}</Text>
                    </View>
                  </View>
                )}

                {/* Category Summary Rows for this child */}
                {group.tuition_overdue > 0 && (
                  <View style={[styles.catRow, { borderLeftColor: '#2563EB' }]}>
                    <View style={styles.catLeft}>
                      <Ionicons name="school-outline" size={15} color="#2563EB" />
                      <Text style={styles.catLabel}>Təhsil haqqı</Text>
                    </View>
                    <Text style={styles.catAmount}>{fmtAzn(group.tuition_overdue)}</Text>
                  </View>
                )}

                {group.service_overdue > 0 && (
                  <View style={[styles.catRow, { borderLeftColor: '#F59E0B' }]}>
                    <View style={styles.catLeft}>
                      <Ionicons name="bus-outline" size={15} color="#D97706" />
                      <Text style={styles.catLabel}>Servis (Nəqliyyat)</Text>
                    </View>
                    <Text style={styles.catAmount}>{fmtAzn(group.service_overdue)}</Text>
                  </View>
                )}

                {group.club_overdue > 0 && (
                  <View style={[styles.catRow, { borderLeftColor: '#7C3AED' }]}>
                    <View style={styles.catLeft}>
                      <Ionicons name="color-palette-outline" size={15} color="#7C3AED" />
                      <Text style={styles.catLabel}>Dərnək</Text>
                    </View>
                    <Text style={styles.catAmount}>{fmtAzn(group.club_overdue)}</Text>
                  </View>
                )}

                {/* Itemized Overdue Months */}
                {group.items.length > 0 && (
                  <View style={styles.itemsWrap}>
                    <Text style={styles.sectionLabel}>
                      {isMultiChild ? `Gecikən aylar (${group.items.length})` : `Detallar (${group.items.length})`}
                    </Text>
                    {group.items.map((it, idx) => (
                      <View key={`${it.contract_type}-${it.period}-${idx}`} style={styles.itemRow}>
                        <View style={styles.itemLeft}>
                          <Text style={styles.itemTitle}>
                            {it.category_label} • {it.period}
                          </Text>
                          {!!it.due_date && <Text style={styles.itemSub}>{it.due_date}</Text>}
                          {it.is_partial && (
                            <Text style={styles.itemPartial}>
                              Qismən ödənilib: {fmtAzn(it.paid_amount)} / {fmtAzn(it.original_amount)}
                            </Text>
                          )}
                        </View>
                        <Text style={styles.itemAmount}>{fmtAzn(it.due_amount)}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </ScrollView>

          {/* Compact Footer Buttons */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.primaryBtn}
              activeOpacity={0.85}
              disabled={submitting}
              onPress={() => handlePress(null)}
            >
              {submitting ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.primaryBtnText}>Aydındır, məlumatlandım</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryBtn}
              activeOpacity={0.8}
              disabled={submitting}
              onPress={() => handlePress(data.contracts_url || '/panel/parent/contracts')}
            >
              <Text style={styles.secondaryBtnText}>Ödəniş qrafikinə bax</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.78)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: Platform.OS === 'ios' ? 44 : 28,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    maxHeight: '82%',
    backgroundColor: '#F4F7FC',
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.45,
    shadowRadius: 30,
    elevation: 24,
  },
  header: {
    backgroundColor: '#B91C1C',
    paddingHorizontal: 15,
    paddingTop: 14,
    paddingBottom: 13,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTextWrap: {
    flex: 1,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  headerSub: {
    color: 'rgba(255, 255, 255, 0.88)',
    fontSize: 11.5,
    fontWeight: '600',
    marginTop: 1,
  },
  totalBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 0, 0, 0.24)',
    borderRadius: 11,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  totalLabel: {
    color: 'rgba(255, 255, 255, 0.92)',
    fontSize: 11.5,
    fontWeight: '700',
  },
  totalValue: {
    color: '#FEF08A',
    fontSize: 17,
    fontWeight: '900',
  },
  scroll: {
    flexGrow: 0,
  },
  scrollContent: {
    padding: 13,
  },
  childBlock: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  childHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingBottom: 8,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  childHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  childName: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
    flex: 1,
  },
  childSubtotalPill: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  childSubtotalText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#DC2626',
  },
  catRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderLeftWidth: 3.5,
    paddingHorizontal: 11,
    paddingVertical: 8,
    marginBottom: 6,
  },
  catLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  catLabel: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  catAmount: {
    fontSize: 13,
    fontWeight: '900',
    color: '#DC2626',
  },
  itemsWrap: {
    marginTop: 4,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    marginBottom: 5,
    marginLeft: 2,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EEF2F6',
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginBottom: 5,
  },
  itemLeft: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0F172A',
  },
  itemSub: {
    fontSize: 10.5,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 1,
  },
  itemPartial: {
    fontSize: 10.5,
    color: '#0369A1',
    fontWeight: '700',
    marginTop: 2,
  },
  itemAmount: {
    fontSize: 12.5,
    fontWeight: '900',
    color: '#DC2626',
  },
  footer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 13,
    gap: 7,
  },
  primaryBtn: {
    height: 43,
    borderRadius: 12,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
  },
  secondaryBtn: {
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    color: '#0F172A',
    fontSize: 12,
    fontWeight: '700',
  },
});
