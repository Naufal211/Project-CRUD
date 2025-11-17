import React from 'react';
import ContactForm from '../../src/components/ContactForm';
import { ContactService } from '../../src/data/ContactService';

export default function EditContactScreen() {
  const handleSave = async (contactData) => {
    try {
      await ContactService.updateContact(contactData.id, contactData);
      // Data akan di-refresh otomatis oleh useFocusEffect di home screen
    } catch (error) {
      console.error('Error updating contact:', error);
    }
  };

  return (
    <ContactForm onSave={handleSave} />
  );
}