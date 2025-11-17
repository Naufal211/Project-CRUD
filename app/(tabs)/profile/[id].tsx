import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { ArrowLeft, User, Mail, Phone, Calendar, Edit3, Trash2, Share2, Star, MoreVertical, PhoneCall, MessageCircle } from 'lucide-react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ContactService } from '../../../src/data/ContactService';
import { LinearGradient } from 'expo-linear-gradient';

function ProfileScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [contact, setContact] = React.useState(null);
  const scrollY = new Animated.Value(0);

  // Animation values
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const avatarScale = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [1, 0.6],
    extrapolate: 'clamp',
  });

  // Load contact data
  React.useEffect(() => {
    loadContact();
  }, [id]);

  const loadContact = async () => {
    try {
      const contacts = await ContactService.getContacts();
      const foundContact = contacts.find(c => c.id === id);
      setContact(foundContact);
    } catch (error) {
      console.error('Error loading contact:', error);
    }
  };

  const handleEdit = () => {
    router.push({
      pathname: '/edit-contact',
      params: { contact: JSON.stringify(contact) }
    });
  };

  const handleDelete = () => {
    // Delete logic here
    router.back();
  };

  const handleCall = () => {
    console.log('Calling:', contact.phone);
  };

  const handleMessage = () => {
    console.log('Messaging:', contact.phone);
  };

  if (!contact) {
    return (
      <View style={styles.loadingContainer}>
        <LinearGradient
          colors={['#6366F1', '#8B5CF6']}
          style={styles.loadingSpinner}
        >
          <User size={32} color="white" />
        </LinearGradient>
        <Text style={styles.loadingText}>Memuat profil...</Text>
      </View>
    );
  }

  // Generate avatar color based on name
  const getAvatarColor = (name) => {
    const colors = ['#6366F1', '#8B5CF6', '#EC4899', '#10B981', '#F59E0B'];
    const index = name.length % colors.length;
    return colors[index];
  };

  return (
    <View style={styles.container}>
      {/* Animated Header */}
      <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
        <LinearGradient
          colors={['#6366F1', '#8B5CF6']}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.headerContent}>
          <TouchableOpacity 
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <ArrowLeft size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profil Kontak</Text>
          <TouchableOpacity style={styles.moreButton}>
            <MoreVertical size={24} color="white" />
          </TouchableOpacity>
        </View>
      </Animated.View>

      <Animated.ScrollView 
        style={styles.content}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        {/* Hero Section */}
        <LinearGradient
          colors={['#6366F1', '#8B5CF6']}
          style={styles.heroSection}
        >
          <Animated.View style={[styles.avatarContainer, { transform: [{ scale: avatarScale }] }]}>
            <LinearGradient
              colors={[getAvatarColor(contact.name), getAvatarColor(contact.name + '1')]}
              style={styles.heroAvatar}
            >
              <Text style={styles.heroAvatarText}>
                {contact.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
              </Text>
            </LinearGradient>
          </Animated.View>
          
          <View style={styles.heroInfo}>
            <Text style={styles.heroName}>{contact.name}</Text>
            <Text style={styles.heroEmail}>{contact.email}</Text>
            <View style={styles.heroStats}>
              <View style={styles.statBadge}>
                <Calendar size={14} color="#94A3B8" />
                <Text style={styles.statText}>Bergabung {contact.createdAt}</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.quickAction} onPress={handleCall}>
            <LinearGradient
              colors={['#10B981', '#34D399']}
              style={styles.quickIcon}
            >
              <PhoneCall size={24} color="white" />
            </LinearGradient>
            <Text style={styles.quickText}>Telepon</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickAction} onPress={handleMessage}>
            <LinearGradient
              colors={['#3B82F6', '#60A5FA']}
              style={styles.quickIcon}
            >
              <MessageCircle size={24} color="white" />
            </LinearGradient>
            <Text style={styles.quickText}>Pesan</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickAction}>
            <LinearGradient
              colors={['#8B5CF6', '#A78BFA']}
              style={styles.quickIcon}
            >
              <Share2 size={24} color="white" />
            </LinearGradient>
            <Text style={styles.quickText}>Bagikan</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickAction}>
            <LinearGradient
              colors={['#F59E0B', '#FBBF24']}
              style={styles.quickIcon}
            >
              <Star size={24} color="white" />
            </LinearGradient>
            <Text style={styles.quickText}>Favorit</Text>
          </TouchableOpacity>
        </View>

        {/* Contact Information */}
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Informasi Kontak</Text>
          
          <View style={styles.infoCards}>
            <View style={styles.infoCard}>
              <LinearGradient
                colors={['#EFF6FF', '#DBEAFE']}
                style={styles.infoIconContainer}
              >
                <Mail size={20} color="#3B82F6" />
              </LinearGradient>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Alamat Email</Text>
                <Text style={styles.infoValue}>{contact.email}</Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <LinearGradient
                colors={['#F0FDF4', '#DCFCE7']}
                style={styles.infoIconContainer}
              >
                <Phone size={20} color="#10B981" />
              </LinearGradient>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Nomor Telepon</Text>
                <Text style={styles.infoValue}>{contact.phone}</Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <LinearGradient
                colors={['#FEF7CD', '#FEF3C7']}
                style={styles.infoIconContainer}
              >
                <Calendar size={20} color="#D97706" />
              </LinearGradient>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Bergabung Pada</Text>
                <Text style={styles.infoValue}>{contact.createdAt}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
            <LinearGradient
              colors={['#6366F1', '#8B5CF6']}
              style={StyleSheet.absoluteFill}
            />
            <Edit3 size={20} color="white" />
            <Text style={styles.editButtonText}>Edit Profil</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <Trash2 size={20} color="#EF4444" />
            <Text style={styles.deleteButtonText}>Hapus Kontak</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Activity */}
        <View style={styles.activitySection}>
          <Text style={styles.sectionTitle}>Aktivitas Terbaru</Text>
          <View style={styles.activityPlaceholder}>
            <Text style={styles.placeholderText}>Tidak ada aktivitas terbaru</Text>
            <Text style={styles.placeholderSubtext}>Riwayat panggilan dan pesan akan muncul di sini</Text>
          </View>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
    zIndex: 1000,
    paddingTop: 40,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    flex: 1,
  },
  backButton: {
    padding: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  moreButton: {
    padding: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
  },
  content: {
    flex: 1,
  },
  heroSection: {
    paddingTop: 80,
    paddingBottom: 40,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 20,
  },
  heroAvatar: {
    width: 120,
    height: 120,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  heroAvatarText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
  },
  heroInfo: {
    alignItems: 'center',
  },
  heroName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  heroEmail: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 16,
  },
  heroStats: {
    flexDirection: 'row',
    gap: 12,
  },
  statBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 6,
  },
  statText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    padding: 24,
    gap: 16,
    backgroundColor: 'white',
  },
  quickAction: {
    flex: 1,
    alignItems: 'center',
  },
  quickIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  quickText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  infoSection: {
    padding: 24,
    backgroundColor: '#F8FAFC',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 20,
  },
  infoCards: {
    gap: 12,
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  infoIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 4,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '600',
  },
  actionSection: {
    padding: 24,
    gap: 12,
    backgroundColor: '#F8FAFC',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    overflow: 'hidden',
    shadowColor: '#6366F1',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  editButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF2F2',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  deleteButtonText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '600',
  },
  activitySection: {
    padding: 24,
    backgroundColor: 'white',
  },
  activityPlaceholder: {
    backgroundColor: '#F8FAFC',
    padding: 40,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
  },
  placeholderText: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 8,
    fontWeight: '500',
  },
  placeholderSubtext: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  loadingSpinner: {
    width: 80,
    height: 80,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  loadingText: {
    fontSize: 16,
    color: '#64748B',
    fontWeight: '500',
  },
});

// ✅ HANYA SATU EXPORT DEFAULT
export default ProfileScreen;