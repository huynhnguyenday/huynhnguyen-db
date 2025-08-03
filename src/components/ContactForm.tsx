'use client';

import React, { useState, useEffect } from 'react';
import { Contact, ContactFormData } from '@/types/contact';
import { contactApi } from '@/lib/api';
import { formatDate, getStatusColor, getStatusText } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import { ChevronDown, ChevronUp, Eye, MessageSquare } from 'lucide-react';

const ContactForm: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [showMessage, setShowMessage] = useState<string | null>(null);

  // Load contacts khi component mount
  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      setLoading(true);
      const data = await contactApi.getAll();
      setContacts(data);
    } catch (error) {
      console.error('Error loading contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name as keyof ContactFormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Vui lòng nhập họ tên';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Vui lòng nhập số điện thoại';
    } else if (!/^[0-9+\-\s()]+$/.test(formData.phone)) {
      newErrors.phone = 'Số điện thoại không hợp lệ';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Vui lòng nhập email';
    } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Vui lòng nhập lời nhắn';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      await contactApi.create(formData);
      
      // Reset form
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        message: '',
      });
      
      // Reload contacts
      await loadContacts();
      
      alert('Gửi thông tin thành công!');
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Có lỗi xảy ra khi gửi thông tin!');
    } finally {
      setLoading(false);
    }
  };

  const handleContactClick = (contact: Contact) => {
    if (selectedContact?._id === contact._id) {
      setSelectedContact(null);
      setShowMessage(null);
    } else {
      setSelectedContact(contact);
      setShowMessage(contact._id);
    }
  };

  const handleStatusUpdate = async (contactId: string, newStatus: 'new' | 'read' | 'replied') => {
    try {
      await contactApi.updateStatus(contactId, newStatus);
      await loadContacts(); // Reload to get updated data
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Quản Lý Thông Tin Liên Hệ
          </h1>
          <p className="text-gray-600">
            Form nhập thông tin và hiển thị danh sách liên hệ
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Thêm Thông Tin Liên Hệ
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Họ và tên"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Nhập họ và tên"
                error={errors.fullName}
                required
              />
              
              <Input
                label="Số điện thoại"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Nhập số điện thoại"
                error={errors.phone}
                required
              />
              
              <Input
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Nhập email"
                error={errors.email}
                required
              />
              
              <Textarea
                label="Lời nhắn"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Nhập lời nhắn"
                error={errors.message}
                required
                rows={4}
              />
              
              <Button
                type="submit"
                loading={loading}
                className="w-full"
                disabled={loading}
              >
                Gửi Thông Tin
              </Button>
            </form>
          </div>

          {/* Data Display Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Danh Sách Liên Hệ ({contacts.length})
            </h2>
            
            {loading ? (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            ) : contacts.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                Chưa có thông tin liên hệ nào
              </div>
            ) : (
              <div className="space-y-3">
                {contacts.map((contact) => (
                  <div key={contact._id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div 
                      className="flex items-center justify-between cursor-pointer"
                      onClick={() => handleContactClick(contact)}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900">{contact.fullName}</h3>
                            <p className="text-sm text-gray-600">{contact.phone}</p>
                            <p className="text-sm text-gray-600">{contact.email}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(contact.status)}`}>
                              {getStatusText(contact.status)}
                            </span>
                            {selectedContact?._id === contact._id ? (
                              <ChevronUp className="h-4 w-4 text-gray-500" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-gray-500" />
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {formatDate(contact.createdAt)}
                        </p>
                      </div>
                    </div>
                    
                    {/* Expanded Message Section */}
                    {selectedContact?._id === contact._id && showMessage === contact._id && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-2 mb-3">
                          <MessageSquare className="h-4 w-4 text-gray-500" />
                          <span className="text-sm font-medium text-gray-700">Lời nhắn:</span>
                        </div>
                        <p className="text-gray-700 bg-gray-50 p-3 rounded-md">
                          {contact.message}
                        </p>
                        
                        {/* Status Update Buttons */}
                        <div className="flex gap-2 mt-4">
                          <Button
                            size="sm"
                            variant={contact.status === 'new' ? 'primary' : 'outline'}
                            onClick={() => handleStatusUpdate(contact._id, 'new')}
                          >
                            Mới
                          </Button>
                          <Button
                            size="sm"
                            variant={contact.status === 'read' ? 'primary' : 'outline'}
                            onClick={() => handleStatusUpdate(contact._id, 'read')}
                          >
                            Đã đọc
                          </Button>
                          <Button
                            size="sm"
                            variant={contact.status === 'replied' ? 'primary' : 'outline'}
                            onClick={() => handleStatusUpdate(contact._id, 'replied')}
                          >
                            Đã trả lời
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm; 