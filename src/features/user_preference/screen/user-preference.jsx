"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import styles from "./user-preference.module.css"
import aturinMascot from "/assets/user_preference/aturin_mascot.svg"
import halfMoonIcon from "/assets/user_preference/half-moon.svg"
import sunLightIcon from "/assets/user_preference/sun-light.svg"
import seaAndSunIcon from "/assets/user_preference/sea-and-sun.svg"
import cloudSunnyIcon from "/assets/user_preference/cloud-sunny.svg"
import arrowLeftIcon from "/assets/user_preference/arrow-left.svg"
import arrowRightIcon from "/assets/user_preference/arrow-right.svg"
import checkCircleIcon from "/assets/user_preference/check-circle.svg"
import { categories } from "../categories/categories.jsx"
import TimePicker from "../../../core/widgets/TimePicker/TimePicker"
import * as userPreferenceAPI from "../../../core/services/api/user_preference_api_service"

const UserPreference = ({ isOpen, onClose, onSave }) => {
  // State untuk form data
  const [formData, setFormData] = useState({
    workStartTime: "09:00",
    workEndTime: "17:00",
    breakDuration: "60",
    maxTasksPerDay: "5",
    categoryPriorities: {}, // Object untuk menyimpan kategori dengan prioritasnya: {kategoriName: priority}
    targetFrequency: "",
    notificationEnabled: true,
    reminderTime: "10",
    sleepPeriods: {
      malam: true,
      siang: false
    },
    sleepTimes: {
      malam: {
        jamTidur: "22:00",
        jamBangun: "06:00"
      },
      siang: {
        jamTidur: "13:00",
        jamBangun: "15:00"
      }
    },
    focusPeriods: {
      pagi: false,
      siang: false,
      sore: false,
      malam: false
    }
  })

  const [errors, setErrors] = useState({})
  const [timeValidationErrors, setTimeValidationErrors] = useState({})
  const [focusedField, setFocusedField] = useState("")
  const [currentStep, setCurrentStep] = useState(0)
  const [existingPreferenceId, setExistingPreferenceId] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  // Fetch existing user preference data when modal opens
  useEffect(() => {
    const fetchUserPreference = async () => {
      if (!isOpen) return;
      setIsLoading(true);
      
      try {
        const existingPreference = await userPreferenceAPI.getCurrentUserPreference();
        console.log('� Transformed Data from API Service:', existingPreference);
        
        if (existingPreference) {
          console.log('✅ Setting form data:', existingPreference);
          setFormData(existingPreference);
          setExistingPreferenceId(existingPreference.id);
        } else {
          console.log('📭 No existing preference found, using default values');
        }
      } catch (error) {
        console.error('❌ Failed to load user preferences:', error);
        // Keep default formData if fetch fails
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserPreference();
  }, [isOpen]);

  // Debug formData changes
  useEffect(() => {
    if (Object.keys(formData.categoryPriorities).length > 0) {
      console.log('🔍 FormData State Updated - categoryPriorities:', formData.categoryPriorities);
    }
    if (formData.sleepPeriods.malam || formData.sleepPeriods.siang) {
      console.log('🔍 FormData State Updated - sleepPeriods:', formData.sleepPeriods);
      console.log('🔍 FormData State Updated - sleepTimes:', formData.sleepTimes);
    }
    if (Object.values(formData.focusPeriods).some(Boolean)) {
      console.log('🔍 FormData State Updated - focusPeriods:', formData.focusPeriods);
    }
  }, [formData.categoryPriorities, formData.sleepPeriods, formData.sleepTimes, formData.focusPeriods]);

  // Frequency options - removed for case 3 (no longer used)
  // const frequencyOptions = [
  //   { value: "1", label: "1x seminggu", description: "Santai aja ~" },
  //   { value: "2", label: "2x seminggu", description: "Lumayan nih ~" },
  //   { value: "3", label: "3x seminggu", description: "Keren~" },
  //   { value: "4", label: "4x seminggu", description: "Si paling konsisten ~" }
  // ]

  // Steps configuration
  const steps = [
    {
      title: "Periode Tidur",
      key: "sleepTime",
      question: "Biasanya kamu mulai tidur dan bangun jam berapa, nih?!"
    },
    {
      title: "Jam Fokus Ideal",
      key: "taskPreferences",
      question: "Kamu paling semangat ngerjain tugas di jam berapa, sih? "
    },
    {
      title: "Prioritas Aktivitas",
      key: "categories",
      question: "Aktivitas apa yang penting untuk kamu jaga dalam hidupmu tiap minggu?"
    }
  ]

  // ESC key handler
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Body scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  // Reset step when modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0);
    }
  }, [isOpen]);

  // Handle input changes
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  // Handle sleep period toggle
  const handleSleepPeriodToggle = (period) => {
    const isCurrentlySelected = formData.sleepPeriods[period];
    
    setFormData((prev) => ({
      ...prev,
      sleepPeriods: {
        ...prev.sleepPeriods,
        [period]: !prev.sleepPeriods[period]
      }
    }));

    // Clear time validation errors when unchecking a sleep period
    if (isCurrentlySelected) {
      const errorKeysToRemove = [
        `${period}JamTidur`,
        `${period}JamBangun`
      ];
      
      setTimeValidationErrors(prev => {
        const newErrors = { ...prev };
        errorKeysToRemove.forEach(key => {
          delete newErrors[key];
        });
        return newErrors;
      });

      // Also clear form validation errors for this period
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[`${period}Tidur`];
        delete newErrors[`${period}Bangun`];
        return newErrors;
      });
    }
  };

  // Handle focus period toggle
  const handleFocusPeriodToggle = (period) => {
    setFormData((prev) => {
      const currentFocusPeriods = prev.focusPeriods;
      const isCurrentlySelected = currentFocusPeriods[period];
      
      // Jika sedang unselect, langsung izinkan
      if (isCurrentlySelected) {
        return {
          ...prev,
          focusPeriods: {
            ...prev.focusPeriods,
            [period]: false
          }
        };
      }
      
      // Jika sedang select, cek apakah sudah ada 2 yang terpilih
      const selectedCount = Object.values(currentFocusPeriods).filter(Boolean).length;
      if (selectedCount >= 2) {
        // Sudah mencapai maksimal, tidak bisa select lagi
        return prev;
      }
      
      // Boleh select
      return {
        ...prev,
        focusPeriods: {
          ...prev.focusPeriods,
          [period]: true
        }
      };
    });
  };

  // Validate sleep time for night period
  const validateNightSleepTime = (timeType, value) => {
    if (timeType === 'jamTidur') {
      // Jam tidur harus antara 18:00-23:59
      const [hours] = value.split(':').map(Number);
      if (hours < 18 || hours > 23) {
        return 'Waktu tidur tidak boleh kurang dari 18:00 dan tidak boleh lebih dari 23:59';
      }
    } else if (timeType === 'jamBangun') {
      // Jam bangun harus antara 00:00-11:59
      const [hours] = value.split(':').map(Number);
      if (hours < 0 || hours > 11) {
        return 'Waktu bangun tidak boleh kurang dari 00:00 dan tidak boleh lebih dari 11:59';
      }
    }
    return null;
  };

  // Validate sleep time for afternoon period
  const validateAfternoonSleepTime = (timeType, value) => {
    // Jam tidur dan bangun siang harus antara 12:00-16:59
    const [hours] = value.split(':').map(Number);
    if (hours < 12 || hours > 16) {
      return 'Waktu tidak boleh kurang dari 12:00 dan tidak boleh lebih dari 16:59';
    }
    return null;
  };

  // Validate that sleep time is not greater than wake time for afternoon
  const validateAfternoonSleepOrder = (jamTidur, jamBangun) => {
    if (!jamTidur || !jamBangun) return null;
    
    const [tidurHours, tidurMinutes] = jamTidur.split(':').map(Number);
    const [bangunHours, bangunMinutes] = jamBangun.split(':').map(Number);
    
    const tidurTime = tidurHours * 60 + tidurMinutes;
    const bangunTime = bangunHours * 60 + bangunMinutes;
    
    if (tidurTime >= bangunTime) {
      return 'Waktu tidur tidak boleh lebih besar atau sama dengan waktu bangun';
    }
    
    return null;
  };

  // Handle sleep time changes
  const handleSleepTimeChange = (period, timeType, value) => {
    const newFormData = {
      ...formData,
      sleepTimes: {
        ...formData.sleepTimes,
        [period]: {
          ...formData.sleepTimes[period],
          [timeType]: value
        }
      }
    };

    setFormData(newFormData);

    // Validate sleep time based on period
    const errorKey = `${period}${timeType.charAt(0).toUpperCase()}${timeType.slice(1)}`;
    let validationError = null;

    if (period === 'malam') {
      validationError = validateNightSleepTime(timeType, value);
    } else if (period === 'siang') {
      validationError = validateAfternoonSleepTime(timeType, value);
      
      // Additional validation for afternoon sleep order
      if (!validationError) {
        const currentSiangTimes = newFormData.sleepTimes.siang;
        const orderError = validateAfternoonSleepOrder(
          currentSiangTimes.jamTidur, 
          currentSiangTimes.jamBangun
        );
        if (orderError && timeType === 'jamTidur') {
          validationError = orderError;
        } else if (orderError && timeType === 'jamBangun') {
          validationError = orderError;
        }
      }
    }
    
    setTimeValidationErrors(prev => ({
      ...prev,
      [errorKey]: validationError
    }));
  };

  // Handle category selection with priority system
  const handleCategoryToggle = (categoryName) => {
    setFormData((prev) => {
      const currentPriorities = prev.categoryPriorities;
      const isCurrentlySelected = categoryName in currentPriorities;
      
      // Jika sedang unselect, hapus dari priorities
      if (isCurrentlySelected) {
        const newPriorities = { ...currentPriorities };
        delete newPriorities[categoryName];
        return {
          ...prev,
          categoryPriorities: newPriorities
        };
      }
      
      // Jika sedang select, cek apakah sudah ada 4 yang terpilih
      if (Object.keys(currentPriorities).length >= 4) {
        // Sudah mencapai maksimal, tidak bisa select lagi
        return prev;
      }
      
      // Cari prioritas terkecil yang belum digunakan (1-4)
      const usedPriorities = Object.values(currentPriorities);
      let nextPriority = 1;
      while (usedPriorities.includes(nextPriority) && nextPriority <= 4) {
        nextPriority++;
      }
      
      // Boleh select dengan prioritas yang ditemukan
      return {
        ...prev,
        categoryPriorities: {
          ...currentPriorities,
          [categoryName]: nextPriority
        }
      };
    });
  };

  // Handle frequency selection - removed for case 3 (no longer used)
  // const handleFrequencyToggle = (frequency) => {
  //   setFormData((prev) => ({
  //     ...prev,
  //     targetFrequency: prev.targetFrequency === frequency ? "" : frequency
  //   }));
  // };

  // Validate current step
  const validateCurrentStep = () => {
    const newErrors = {};
    
    switch (currentStep) {
      case 0: // Periode Tidur
        // Validasi minimal satu periode tidur harus dipilih
        if (!formData.sleepPeriods.malam && !formData.sleepPeriods.siang) {
          newErrors.sleepPeriods = "Pilih minimal 1 opsi";
        }
        
        // Validasi waktu tidur malam jika dipilih
        if (formData.sleepPeriods.malam) {
          if (!formData.sleepTimes.malam.jamTidur) {
            newErrors.malamTidur = "Jam tidur malam harus diisi";
          } else {
            // Validasi range jam tidur malam (18:00-23:59)
            const validationError = validateNightSleepTime('jamTidur', formData.sleepTimes.malam.jamTidur);
            if (validationError) {
              newErrors.malamTidur = validationError;
            }
          }
          
          if (!formData.sleepTimes.malam.jamBangun) {
            newErrors.malamBangun = "Jam bangun malam harus diisi";
          } else {
            // Validasi range jam bangun malam (00:00-11:59)
            const validationError = validateNightSleepTime('jamBangun', formData.sleepTimes.malam.jamBangun);
            if (validationError) {
              newErrors.malamBangun = validationError;
            }
          }
        }
        
        // Validasi waktu tidur siang jika dipilih
        if (formData.sleepPeriods.siang) {
          if (!formData.sleepTimes.siang.jamTidur) {
            newErrors.siangTidur = "Jam tidur siang harus diisi";
          } else {
            // Validasi range jam tidur siang (12:00-16:59)
            const validationError = validateAfternoonSleepTime('jamTidur', formData.sleepTimes.siang.jamTidur);
            if (validationError) {
              newErrors.siangTidur = validationError;
            }
          }
          
          if (!formData.sleepTimes.siang.jamBangun) {
            newErrors.siangBangun = "Jam bangun siang harus diisi";
          } else {
            // Validasi range jam bangun siang (12:00-16:59)
            const validationError = validateAfternoonSleepTime('jamBangun', formData.sleepTimes.siang.jamBangun);
            if (validationError) {
              newErrors.siangBangun = validationError;
            }
          }
          
          // Validasi urutan waktu tidur siang
          if (formData.sleepTimes.siang.jamTidur && formData.sleepTimes.siang.jamBangun) {
            const orderError = validateAfternoonSleepOrder(
              formData.sleepTimes.siang.jamTidur, 
              formData.sleepTimes.siang.jamBangun
            );
            if (orderError) {
              newErrors.siangBangun = orderError;
            }
          }
        }
        break;
        
      case 1: // Jam Fokus Ideal
        // Validasi minimal satu periode fokus harus dipilih
        const selectedFocusPeriods = Object.values(formData.focusPeriods || {}).filter(Boolean);
        if (selectedFocusPeriods.length === 0) {
          newErrors.focusPeriods = "Pilih minimal 1 opsi";
        } else if (selectedFocusPeriods.length > 2) {
          newErrors.focusPeriods = "Pilih maksimal 2 periode waktu fokus";
        }
        break;
        
      case 2: // Kategori
        // Validasi minimal satu kategori harus dipilih
        const selectedCategoriesCount = Object.keys(formData.categoryPriorities).length;
        if (selectedCategoriesCount === 0) {
          newErrors.categories = "Pilih minimal 1 kategori aktivitas";
        } else if (selectedCategoriesCount > 4) {
          newErrors.categories = "Pilih maksimal 4 kategori aktivitas";
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Check if current step is valid (for button styling)
  const isCurrentStepValid = () => {
    switch (currentStep) {
      case 0: // Periode Tidur
        // Check if at least one sleep period is selected
        const hasSleepPeriod = formData.sleepPeriods.malam || formData.sleepPeriods.siang;
        if (!hasSleepPeriod) return false;

        // Check if there are any time validation errors for selected periods only
        const relevantErrorKeys = [];
        if (formData.sleepPeriods.malam) {
          relevantErrorKeys.push('malamJamTidur', 'malamJamBangun');
        }
        if (formData.sleepPeriods.siang) {
          relevantErrorKeys.push('siangJamTidur', 'siangJamBangun');
        }
        
        const hasRelevantTimeValidationErrors = relevantErrorKeys.some(
          key => timeValidationErrors[key] !== null && timeValidationErrors[key] !== undefined
        );
        if (hasRelevantTimeValidationErrors) return false;

        // Check specific validations for selected periods
        if (formData.sleepPeriods.malam) {
          if (!formData.sleepTimes.malam.jamTidur || !formData.sleepTimes.malam.jamBangun) return false;
          
          // Check night time validation
          const nightTidurError = validateNightSleepTime('jamTidur', formData.sleepTimes.malam.jamTidur);
          const nightBangunError = validateNightSleepTime('jamBangun', formData.sleepTimes.malam.jamBangun);
          if (nightTidurError || nightBangunError) return false;
        }

        if (formData.sleepPeriods.siang) {
          if (!formData.sleepTimes.siang.jamTidur || !formData.sleepTimes.siang.jamBangun) return false;
          
          // Check afternoon time validation
          const afternoonTidurError = validateAfternoonSleepTime('jamTidur', formData.sleepTimes.siang.jamTidur);
          const afternoonBangunError = validateAfternoonSleepTime('jamBangun', formData.sleepTimes.siang.jamBangun);
          if (afternoonTidurError || afternoonBangunError) return false;

          // Check sleep time order for afternoon
          const orderError = validateAfternoonSleepOrder(
            formData.sleepTimes.siang.jamTidur, 
            formData.sleepTimes.siang.jamBangun
          );
          if (orderError) return false;
        }

        return true;
      case 1: // Jam Fokus Ideal
        const selectedFocusPeriods = Object.values(formData.focusPeriods || {}).filter(Boolean);
        return selectedFocusPeriods.length > 0 && selectedFocusPeriods.length <= 2;
      case 2: // Kategori
        const categoriesCount = Object.keys(formData.categoryPriorities).length;
        return categoriesCount > 0 && categoriesCount <= 4;
      default:
        return true;
    }
  };

  // Navigate to next step
  const handleNext = async () => {
    if (validateCurrentStep()) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        // Last step - save data
        await saveUserPreference();
      }
    }
  };

  // Function to save user preference data
  const saveUserPreference = async () => {   
    setIsLoading(true);
    
    try {
      console.log('💾 Saving Form Data:', formData);
      
      if (existingPreferenceId) {
        const result = await userPreferenceAPI.updateUserPreference(existingPreferenceId, formData);
      } else {
        const newPreference = await userPreferenceAPI.createUserPreference(formData);
        setExistingPreferenceId(newPreference.id);
      }
      
      // Call onSave callback if provided (for backward compatibility)
      if (onSave) {
        onSave(formData);
      }
      
      onClose();
      
      // Show success message (you can add toast here later)
      console.log('🎉 User preference saved successfully!');
      
    } catch (error) {
      console.error('❌ Failed to save user preferences:', error);
      console.error('❌ Error details:', error.response?.data);
      // You can add error toast here later
      alert('Gagal menyimpan preferensi. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  // Navigate to previous step
  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      onClose();
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    handleNext(); // Use handleNext instead of direct validation
  };

  // Handle backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleFocus = (field) => setFocusedField(field);
  const handleBlur = () => setFocusedField("");

  // Render current step content
  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className={styles.section}>
            {/* Periode Tidur Header */}
            <div className={styles.sleepPeriodHeader}>
              <h3 className={styles.sleepPeriodTitle}>Periode Tidur</h3>
              <div className={styles.sleepPeriodToggles}>
                <label className={styles.sleepPeriodToggle}>
                  <input
                    type="checkbox"
                    checked={formData.sleepPeriods.malam}
                    onChange={() => handleSleepPeriodToggle('malam')}
                    className={styles.checkbox}
                  />
                  <span className={styles.checkboxText}>Malam</span>
                </label>
                <label className={styles.sleepPeriodToggle}>
                  <input
                    type="checkbox"
                    checked={formData.sleepPeriods.siang}
                    onChange={() => handleSleepPeriodToggle('siang')}
                    className={styles.checkbox}
                  />
                  <span className={styles.checkboxText}>Siang</span>
                </label>
              </div>
            </div>
            {errors.sleepPeriods && <span className={styles.errorText}>{errors.sleepPeriods}</span>}

            {/* Tidur Malam */}
            {formData.sleepPeriods.malam && (
              <div className={styles.sleepSection}>
                <div className={styles.sleepSectionHeader}>
                  <img src={halfMoonIcon} alt="Half Moon" className={styles.sleepIcon} />
                  <h4 className={styles.sleepSectionTitle}>Tidur Malam</h4>
                </div>
                <div className={styles.timeFields}>
                  <div className={styles.field}>
                    <label className={styles.label}>Jam Tidur</label>
                    <TimePicker
                      value={formData.sleepTimes.malam.jamTidur}
                      onChange={(value) => handleSleepTimeChange('malam', 'jamTidur', value)}
                      onFocus={() => handleFocus("malamTidur")}
                      onBlur={handleBlur}
                      placeholder="-- : --"
                      error={!!errors.malamTidur || !!timeValidationErrors.malamJamTidur}
                    />
                    {errors.malamTidur && <span className={styles.errorText}>{errors.malamTidur}</span>}
                    {timeValidationErrors.malamJamTidur && <span className={styles.errorText}>{timeValidationErrors.malamJamTidur}</span>}
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Jam Bangun</label>
                    <TimePicker
                      value={formData.sleepTimes.malam.jamBangun}
                      onChange={(value) => handleSleepTimeChange('malam', 'jamBangun', value)}
                      onFocus={() => handleFocus("malamBangun")}
                      onBlur={handleBlur}
                      placeholder="-- : --"
                      error={!!errors.malamBangun || !!timeValidationErrors.malamJamBangun}
                    />
                    {errors.malamBangun && <span className={styles.errorText}>{errors.malamBangun}</span>}
                    {timeValidationErrors.malamJamBangun && <span className={styles.errorText}>{timeValidationErrors.malamJamBangun}</span>}
                  </div>
                </div>
              </div>
            )}

            {/* Tidur Siang */}
            {formData.sleepPeriods.siang && (
              <div className={styles.sleepSection}>
                <div className={styles.sleepSectionHeader}>
                  <img src={sunLightIcon} alt="Sun Light" className={styles.sleepIcon} />
                  <h4 className={styles.sleepSectionTitle}>Tidur Siang</h4>
                </div>
                <div className={styles.timeFields}>
                  <div className={styles.field}>
                    <label className={styles.label}>Jam Tidur</label>
                    <TimePicker
                      value={formData.sleepTimes.siang.jamTidur}
                      onChange={(value) => handleSleepTimeChange('siang', 'jamTidur', value)}
                      onFocus={() => handleFocus("siangTidur")}
                      onBlur={handleBlur}
                      placeholder="-- : --"
                      error={!!errors.siangTidur || !!timeValidationErrors.siangJamTidur}
                    />
                    {errors.siangTidur && <span className={styles.errorText}>{errors.siangTidur}</span>}
                    {timeValidationErrors.siangJamTidur && <span className={styles.errorText}>{timeValidationErrors.siangJamTidur}</span>}
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Jam Bangun</label>
                    <TimePicker
                      value={formData.sleepTimes.siang.jamBangun}
                      onChange={(value) => handleSleepTimeChange('siang', 'jamBangun', value)}
                      onFocus={() => handleFocus("siangBangun")}
                      onBlur={handleBlur}
                      placeholder="-- : --"
                      error={!!errors.siangBangun || !!timeValidationErrors.siangJamBangun}
                    />
                    {errors.siangBangun && <span className={styles.errorText}>{errors.siangBangun}</span>}
                    {timeValidationErrors.siangJamBangun && <span className={styles.errorText}>{timeValidationErrors.siangJamBangun}</span>}
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 1:
        return (
          <div className={styles.section}>
            {/* Jam Fokus Ideal Header */}
            <div className={styles.sleepPeriodHeader}>
              <h3 className={styles.sleepPeriodTitle}>Jam Fokus Ideal</h3>
            </div>
            
            <div className={styles.focusPeriodGrid}>
              <div 
                className={`${styles.focusPeriodCard} ${formData.focusPeriods?.pagi ? styles.focusPeriodCardSelected : ''}`}
                onClick={() => handleFocusPeriodToggle('pagi')}
              >
                <img src={seaAndSunIcon} alt="Pagi" className={styles.focusPeriodIcon} />
                <div className={styles.focusPeriodText}>
                  <span className={styles.checkboxText}>Pagi</span>
                  <span className={styles.timeText}>(06:00 - 10:00)</span>
                </div>
                {formData.focusPeriods?.pagi && (
                  <img src={checkCircleIcon} alt="Selected" className={styles.checkIcon} />
                )}
              </div>

              <div 
                className={`${styles.focusPeriodCard} ${formData.focusPeriods?.siang ? styles.focusPeriodCardSelected : ''}`}
                onClick={() => handleFocusPeriodToggle('siang')}
              >
                <img src={sunLightIcon} alt="Siang" className={styles.focusPeriodIcon} />
                <div className={styles.focusPeriodText}>
                  <span className={styles.checkboxText}>Siang</span>
                  <span className={styles.timeText}>(10:00 - 14:00)</span>
                </div>
                {formData.focusPeriods?.siang && (
                  <img src={checkCircleIcon} alt="Selected" className={styles.checkIcon} />
                )}
              </div>

              <div 
                className={`${styles.focusPeriodCard} ${formData.focusPeriods?.sore ? styles.focusPeriodCardSelected : ''}`}
                onClick={() => handleFocusPeriodToggle('sore')}
              >
                <img src={cloudSunnyIcon} alt="Sore" className={styles.focusPeriodIcon} />
                <div className={styles.focusPeriodText}>
                  <span className={styles.checkboxText}>Sore</span>
                  <span className={styles.timeText}>(14:00 - 18:00)</span>
                </div>
                {formData.focusPeriods?.sore && (
                  <img src={checkCircleIcon} alt="Selected" className={styles.checkIcon} />
                )}
              </div>

              <div 
                className={`${styles.focusPeriodCard} ${formData.focusPeriods?.malam ? styles.focusPeriodCardSelected : ''}`}
                onClick={() => handleFocusPeriodToggle('malam')}
              >
                <img src={halfMoonIcon} alt="Malam" className={styles.focusPeriodIcon} />
                <div className={styles.focusPeriodText}>
                  <span className={styles.checkboxText}>Malam</span>
                  <span className={styles.timeText}>(18:00 - 22:00)</span>
                </div>
                {formData.focusPeriods?.malam && (
                  <img src={checkCircleIcon} alt="Selected" className={styles.checkIcon} />
                )}
              </div>
            </div>
            {errors.focusPeriods && <span className={styles.errorText}>{errors.focusPeriods}</span>}
          </div>
        );

      case 2:
        return (
          <div className={styles.section}>
            {/* Prioritas Aktivitas Header */}
            <div className={styles.sleepPeriodHeader}>
              <h3 className={styles.sleepPeriodTitle}>Prioritas Aktivitas</h3>
            </div>
            
            <div className={styles.categoriesGrid}>
              {categories.map((category) => (
                <div 
                  key={category.name}
                  className={`${styles.categoryCard} ${category.name in formData.categoryPriorities ? styles.categoryCardSelected : ''}`}
                  onClick={() => handleCategoryToggle(category.name)}
                >
                  <img src={category.iconPath} alt={category.label} className={styles.categoryIcon} />
                  <div className={styles.categoryText}>
                    <span className={styles.checkboxText}>{category.label}</span>
                  </div>
                  {category.name in formData.categoryPriorities && (
                    <div className={styles.priorityBadge}>
                      {formData.categoryPriorities[category.name]}
                    </div>
                  )}
                </div>
              ))}
            </div>
            {errors.categories && <span className={styles.errorText}>{errors.categories}</span>}
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        {/* Close Button */}
        <button 
          type="button"
          onClick={onClose}
          className={styles.closeButton}
        >
          ×
        </button>

        {/* Progress Indicator */}
        <div className={styles.progressContainer}>
          <h2 className={styles.progressTitle}>
            Pertanyaan {currentStep + 1} dari {steps.length}
          </h2>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill}
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Mascot and Question */}
        <div className={styles.mascotSection}>
          <img 
            src={aturinMascot} 
            alt="Aturin Mascot" 
            className={styles.mascotIcon}
          />
          <div className={styles.chatBubble}>
            <p className={styles.questionText}>
              {steps[currentStep].question}
            </p>
            {/* Maximum selection info for cases 1 and 2 */}
            {(currentStep === 1 || currentStep === 2) && (
              <p className={styles.maxSelectionText}>
                {currentStep === 1 ? 'Pilih maksimal 2 jawaban' : 'Pilih maksimal 4 jawaban'}
              </p>
            )}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className={`${styles.form} ${currentStep === 2 ? styles.categoriesStep : ''}`}>
          {/* Step Content with animation */}
          <div className={styles.stepContainer}>
            {renderStepContent()}
          </div>
        </form>

        {/* Buttons - Fixed at bottom */}
        <div className={styles.buttons}>
          {currentStep > 0 && (
            <button 
              type="button" 
              onClick={handlePrevious} 
              className={styles.cancelButton}
            >
              <img src={arrowLeftIcon} alt="Arrow Left" className={styles.buttonIcon} />
              Kembali
            </button>
          )}
          <button 
            type="button"
            onClick={isCurrentStepValid() ? handleNext : undefined}
            className={`${styles.saveButton} ${!isCurrentStepValid() ? styles.disabledButton : ''}`}
            disabled={!isCurrentStepValid()}
          >
            {currentStep === steps.length - 1 
              ? 'Selesai'
              : 'Lanjut'
            }
            {currentStep < steps.length - 1 && (
              <img src={arrowRightIcon} alt="Arrow Right" className={styles.buttonIcon} />
            )}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default UserPreference;
