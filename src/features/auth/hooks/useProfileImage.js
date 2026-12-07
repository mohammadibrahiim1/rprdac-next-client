import { useState, useRef } from 'react';
import { toast } from 'react-hot-toast';

export default function useProfileImage() {
  const [profilePicture, setProfilePicture] = useState(null);
  const [profilePreview, setProfilePreview] = useState(null);

  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('অনুগ্রহ করে একটি ছবি আপলোড করুন');
      return;
    }

    if (file.size > 500 * 1024) {
      toast.error('ছবির সাইজ সর্বোচ্চ ৫০০KB হতে পারে');
      return;
    }

    setProfilePicture(file);

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfilePreview(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setProfilePicture(null);
    setProfilePreview(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return {
    profilePicture,
    profilePreview,
    fileInputRef,
    handleFileChange,
    removeImage,
  };
}
