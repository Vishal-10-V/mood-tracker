/**
 * useMoodTracker.js
 * Custom hook for managing mood tracking state and operations
 */

import { useState, useEffect, useCallback } from 'react';
import {
  getMoodEntries,
  saveMoodEntry,
  deleteMoodEntry,
  clearAllMoodEntries,
  getTodaysMood,
  getMoodStats,
  getMostFrequentMood,
  getWeeklyMoodData,
} from '../utils/localStorage';
import { getMoodMessage } from '../utils/moodData';

const useMoodTracker = () => {
  const [entries, setEntries] = useState([]);
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [todaysMood, setTodaysMood] = useState(null);
  const [moodMessage, setMoodMessage] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [saveMessage, setSaveMessage] = useState('');

  // Load entries from localStorage on mount
  useEffect(() => {
    const savedEntries = getMoodEntries();
    setEntries(savedEntries);
    const todayEntry = getTodaysMood();
    if (todayEntry) setTodaysMood(todayEntry);
  }, []);

  // Select a mood — updates UI state only (not saved yet)
  const handleMoodSelect = useCallback((moodId) => {
    setSelectedMood(moodId);
    setMoodMessage(getMoodMessage(moodId));
  }, []);

  // Save the current mood entry
  const handleSaveMood = useCallback(() => {
    if (!selectedMood) return;
    const newEntry = saveMoodEntry({ mood: selectedMood, note: note.trim() });
    if (newEntry) {
      setEntries((prev) => [newEntry, ...prev]);
      setTodaysMood(newEntry);
      setNote('');
      setSaveMessage('Mood saved successfully!');
      setTimeout(() => setSaveMessage(''), 3000);
    }
  }, [selectedMood, note]);

  // Delete a mood entry
  const handleDeleteEntry = useCallback((id) => {
    const updated = deleteMoodEntry(id);
    setEntries(updated);
    const todayEntry = getTodaysMood();
    setTodaysMood(todayEntry);
  }, []);

  // Clear all entries
  const handleClearAll = useCallback(() => {
    clearAllMoodEntries();
    setEntries([]);
    setTodaysMood(null);
    setSelectedMood(null);
    setMoodMessage('');
  }, []);

  // Filtered entries based on date filter
  const getFilteredEntries = useCallback(() => {
    if (!filterDate) return entries;
    return entries.filter((e) => e.date === filterDate);
  }, [entries, filterDate]);

  // Analytics
  const moodStats = getMoodStats(entries);
  const mostFrequentMood = getMostFrequentMood(entries);
  const weeklyData = getWeeklyMoodData();
  const totalEntries = entries.length;

  // Pie chart data for Recharts
  const pieChartData = Object.entries(moodStats).map(([mood, count]) => ({
    name: mood.charAt(0).toUpperCase() + mood.slice(1),
    value: count,
    mood,
  }));

  return {
    entries,
    selectedMood,
    note,
    todaysMood,
    moodMessage,
    filterDate,
    saveMessage,
    filteredEntries: getFilteredEntries(),
    moodStats,
    mostFrequentMood,
    weeklyData,
    totalEntries,
    pieChartData,
    handleMoodSelect,
    handleSaveMood,
    handleDeleteEntry,
    handleClearAll,
    setNote,
    setFilterDate,
  };
};

export default useMoodTracker;
