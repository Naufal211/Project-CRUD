import React from 'react';
import ContactForm from '../../src/components/ContactForm';
import { ContactService } from '../../src/data/ContactService';

export default function AddContactScreen() {
  const handleSave = async (contactData) => {
    try {
      await ContactService.addContact(contactData);
      // Data akan di-refresh otomatis oleh useFocusEffect di home screen
    } catch (error) {
      console.error('Error adding contact:', error);
    }
  };

  return (
    <ContactForm onSave={handleSave} />
  );
}