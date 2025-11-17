import AsyncStorage from '@react-native-async-storage/async-storage';

const CONTACTS_KEY = '@contacts';

export const ContactService = {
  // CREATE - Tambah kontak baru
  async addContact(contact) {
    try {
      const contacts = await this.getContacts();
      const newContact = {
        id: Date.now().toString(),
        ...contact,
        createdAt: new Date().toLocaleDateString('id-ID', { 
          day: 'numeric', 
          month: 'short', 
          year: 'numeric' 
        })
      };
      contacts.unshift(newContact); // Tambah di awal array
      await AsyncStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts));
      return newContact;
    } catch (error) {
      console.error('Error adding contact:', error);
      throw error;
    }
  },

  // READ - Ambil semua kontak
  async getContacts() {
    try {
      const contactsJson = await AsyncStorage.getItem(CONTACTS_KEY);
      return contactsJson ? JSON.parse(contactsJson) : [];
    } catch (error) {
      console.error('Error getting contacts:', error);
      return [];
    }
  },

  // UPDATE - Update kontak
  async updateContact(id, updatedContact) {
    try {
      const contacts = await this.getContacts();
      const index = contacts.findIndex(contact => contact.id === id);
      if (index !== -1) {
        contacts[index] = { 
          ...contacts[index], 
          ...updatedContact 
        };
        await AsyncStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts));
        return contacts[index];
      }
      return null;
    } catch (error) {
      console.error('Error updating contact:', error);
      throw error;
    }
  },

  // DELETE - Hapus kontak
  async deleteContact(id) {
    try {
      const contacts = await this.getContacts();
      const filteredContacts = contacts.filter(contact => contact.id !== id);
      await AsyncStorage.setItem(CONTACTS_KEY, JSON.stringify(filteredContacts));
      return true;
    } catch (error) {
      console.error('Error deleting contact:', error);
      throw error;
    }
  }
};