import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Animated
} from 'react-native';
import { Plus, User, Mail, Phone, Edit, Trash2, Users, BookUser, Search, Filter, Star } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const HomePage = ({ contacts, onAddContact, onEditContact, onDeleteContact }) => {
  const router = useRouter();
  const scrollY = new Animated.Value(0);

  const handleAdd = () => {
    router.push('/add-contact');
  };

  const handleEdit = (contact) => {
    router.push({
      pathname: '/edit-contact',
      params: { 
        contact: JSON.stringify(contact) 
      }
    });
  };

  const handleProfile = (contact) => {
    router.push({
      pathname: `/profile/${contact.id}`,
      params: { id: contact.id }
    });
  };

  // Avatar colors
  const avatarColors = ['#6366F1', '#8B5CF6', '#EC4899', '#10B981', '#F59E0B'];
  
  const getAvatarColor = (index) => {
    return avatarColors[index % avatarColors.length];
  };

  const renderContactItem = ({ item, index }) => (
    <TouchableOpacity 
      style={styles.contactCard}
      onPress={() => handleProfile(item)}
      activeOpacity={0.8}
    >
      <View style={styles.contactMain}>
        <LinearGradient
          colors={[getAvatarColor(index), getAvatarColor(index + 2)]}
          style={styles.avatar}
        >
          <Text style={styles.avatarText}>
            {item.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
          </Text>
        </LinearGradient>
        
        <View style={styles.contactInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.contactName}>{item.name}</Text>
            {index < 3 && <Star size={14} color="#F59E0B" fill="#F59E0B" />}
          </View>
          <View style={styles.contactMeta}>
            <Mail size={12} color="#94A3B8" />
            <Text style={styles.contactEmail} numberOfLines={1}>{item.email}</Text>
          </View>
          <View style={styles.contactMeta}>
            <Phone size={12} color="#94A3B8" />
            <Text style={styles.phoneText}>{item.phone}</Text>
          </View>
        </View>
      </View>

      <View style={styles.contactFooter}>
        <Text style={styles.createdDate}>{item.createdAt}</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              handleEdit(item);
            }}
            style={styles.actionButton}
          >
            <Edit size={16} color="#64748B" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              onDeleteContact(item.id);
            }}
            style={styles.actionButton}
          >
            <Trash2 size={16} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        style={styles.emptyIllustration}
      >
        <Users size={48} color="white" />
      </LinearGradient>
      <Text style={styles.emptyTitle}>Tidak Ada Kontak</Text>
      <Text style={styles.emptyText}>
        Mulai dengan menambahkan kontak pertama Anda
      </Text>
      <TouchableOpacity style={styles.emptyButton} onPress={handleAdd}>
        <LinearGradient
          colors={['#6366F1', '#8B5CF6']}
          style={StyleSheet.absoluteFill}
        />
        <Plus size={20} color="white" />
        <Text style={styles.emptyButtonText}>Tambah Kontak</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.welcomeText}>Halo,</Text>
            <Text style={styles.headerTitle}>Kontak Saya</Text>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <LinearGradient
              colors={['#EC4899', '#F59E0B']}
              style={styles.profileAvatar}
            >
              <Text style={styles.profileAvatarText}>ME</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Users size={20} color="#6366F1" />
            </View>
            <View>
              <Text style={styles.statNumber}>{contacts.length}</Text>
              <Text style={styles.statLabel}>Total Kontak</Text>
            </View>
          </View>
          
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#F0FDF4' }]}>
              <Star size={20} color="#10B981" />
            </View>
            <View>
              <Text style={styles.statNumber}>
                {contacts.filter(c => c.name.includes(' ')).length}
              </Text>
              <Text style={styles.statLabel}>Favorit</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Content */}
      <View style={styles.content}>
        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.quickAction}>
            <View style={[styles.quickIcon, { backgroundColor: '#EFF6FF' }]}>
              <Search size={20} color="#3B82F6" />
            </View>
            <Text style={styles.quickText}>Cari</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.quickAction}>
            <View style={[styles.quickIcon, { backgroundColor: '#F0FDF4' }]}>
              <Filter size={20} color="#10B981" />
            </View>
            <Text style={styles.quickText}>Filter</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.quickAction}>
            <View style={[styles.quickIcon, { backgroundColor: '#FEF7CD' }]}>
              <Star size={20} color="#EAB308" />
            </View>
            <Text style={styles.quickText}>Favorit</Text>
          </TouchableOpacity>
        </View>

        {/* Contact List */}
        {contacts.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={contacts}
            renderItem={renderContactItem}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={handleAdd}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={['#6366F1', '#8B5CF6']}
          style={styles.fabGradient}
        >
          <Plus size={24} color="white" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  profileButton: {
    padding: 4,
  },
  profileAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileAvatarText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  content: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  quickActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 16,
  },
  quickAction: {
    flex: 1,
    alignItems: 'center',
  },
  quickIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  listContent: {
    padding: 20,
    paddingBottom: 100,
  },
  contactCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginBottom: 12,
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
  contactMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  contactInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  contactName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  contactMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  contactEmail: {
    fontSize: 14,
    color: '#64748B',
    flex: 1,
  },
  phoneText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  contactFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 16,
  },
  createdDate: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 40,
  },
  emptyIllustration: {
    width: 120,
    height: 120,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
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
  emptyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    shadowColor: '#6366F1',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  fabGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomePage;