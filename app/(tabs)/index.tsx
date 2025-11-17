import React, { useState, useEffect } from 'react';
import { StatusBar } from 'react-native';
import HomePage from '../../src/components/HomePage';
import DeleteModal from '../../src/components/DeleteModal';
import { ContactService } from '../../src/data/ContactService';
import { useFocusEffect } from 'expo-router';

export default function TabOneScreen() {
  const [contacts, setContacts] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [contactToDelete, setContactToDelete] = useState(null);

  // Load contacts setiap kali screen focus
  useFocusEffect(
    React.useCallback(() => {
      loadContacts();
    }, [])
  );

  const loadContacts = async () => {
    try {
      const contactsData = await ContactService.getContacts();
      setContacts(contactsData);
    } catch (error) {
      console.error('Error loading contacts:', error);
    }
  };

  const handleAddContact = async (contactData) => {
    try {
      await ContactService.addContact(contactData);
      await loadContacts(); 
    } catch (error) {
      console.error('Error adding contact:', error);
    }
  };

  const handleEditContact = async (contactData) => {
    try {
      await ContactService.updateContact(contactData.id, contactData);
      await loadContacts(); 
    } catch (error) {
      console.error('Error updating contact:', error);
    }
  };

  const handleDeleteContact = (contactId) => {
    setContactToDelete(contactId);
    setShowDeleteModal(true);
  };


  const confirmDelete = async () => {
    try {
      await ContactService.deleteContact(contactToDelete);
      await loadContacts(); // Refresh data
      setShowDeleteModal(false);
      setContactToDelete(null);
    } catch (error) {
      console.error('Error deleting contact:', error);
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setContactToDelete(null);
  };

  return (
    <>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor="#2563EB" 
      />
      <HomePage
        contacts={contacts}
        onAddContact={handleAddContact}
        onEditContact={handleEditContact}
        onDeleteContact={handleDeleteContact}
      />
      <DeleteModal 
        show={showDeleteModal}
        onCancel={cancelDelete}
        onConfirm={confirmDelete}
      />
    </>
  );
}