/**
 * localStorage.js
 * Utility functions for reading and writing mood data to localStorage
 */

const STORAGE_KEY = 'moodTracker_entries';
const THEME_KEY = 'moodTracker_theme';

/**
 * Get all mood entries from localStorage
 * @returns {Array} Array of mood entry objects
 */
export const getMoodEntries = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading mood entries from localStorage:', error);
    return [];
  }
};

/**
 * Save a new mood entry to localStorage
 * @param {Object} entry - Mood entry object { id, mood, note, timestamp, date }
 */
export const saveMoodEntry = (entry) => {
  try {
    const entries = getMoodEntries();
    const newEntry = {
      id: Date.now().toString(),
      ...entry,
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString('en-CA'), // YYYY-MM-DD format
    };
    const updatedEntries = [newEntry, ...entries];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));
    return newEntry;
  } catch (error) {
    console.error('Error saving mood entry to localStorage:', error);
    return null;
  }
};

/**
 * Delete a mood entry by ID
 * @param {string} id - Entry ID to delete
 */
export const deleteMoodEntry = (id) => {
  try {
    const entries = getMoodEntries();
    const updatedEntries = entries.filter((entry) => entry.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));
    return updatedEntries;
  } catch (error) {
    console.error('Error deleting mood entry from localStorage:', error);
    return getMoodEntries();
  }
};

/**
 * Clear all mood entries from localStorage
 */
export const clearAllMoodEntries = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return [];
  } catch (error) {
    console.error('Error clearing mood entries from localStorage:', error);
    return [];
  }
};

/**
 * Get today's mood entry (most recent entry for today)
 * @returns {Object|null} Today's mood entry or null
 */
export const getTodaysMood = () => {
  try {
    const entries = getMoodEntries();
    const today = new Date().toLocaleDateString('en-CA');
    return entries.find((entry) => entry.date === today) || null;
  } catch (error) {
    console.error('Error getting today\'s mood:', error);
    return null;
  }
};

/**
 * Get mood entries for a specific date
 * @param {string} date - Date string in YYYY-MM-DD format
 * @returns {Array} Array of mood entries for that date
 */
export const getMoodEntriesByDate = (date) => {
  try {
    const entries = getMoodEntries();
    return entries.filter((entry) => entry.date === date);
  } catch (error) {
    console.error('Error getting mood entries by date:', error);
    return [];
  }
};

/**
 * Get mood entries for the last N days
 * @param {number} days - Number of days to look back
 * @returns {Array} Array of mood entries
 */
export const getMoodEntriesLastNDays = (days = 7) => {
  try {
    const entries = getMoodEntries();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    return entries.filter((entry) => new Date(entry.timestamp) >= cutoffDate);
  } catch (error) {
    console.error('Error getting mood entries for last N days:', error);
    return [];
  }
};

/**
 * Get mood statistics (count per mood type)
 * @param {Array} entries - Optional array of entries (defaults to all entries)
 * @returns {Object} Object with mood counts
 */
export const getMoodStats = (entries = null) => {
  try {
    const data = entries || getMoodEntries();
    const stats = {};
    data.forEach((entry) => {
      stats[entry.mood] = (stats[entry.mood] || 0) + 1;
    });
    return stats;
  } catch (error) {
    console.error('Error calculating mood stats:', error);
    return {};
  }
};

/**
 * Get the most frequent mood
 * @param {Array} entries - Optional array of entries
 * @returns {string|null} Most frequent mood ID or null
 */
export const getMostFrequentMood = (entries = null) => {
  try {
    const stats = getMoodStats(entries);
    if (Object.keys(stats).length === 0) return null;
    return Object.entries(stats).reduce((a, b) => (a[1] > b[1] ? a : b))[0];
  } catch (error) {
    console.error('Error getting most frequent mood:', error);
    return null;
  }
};

/**
 * Get weekly mood data (entries grouped by day of week)
 * @returns {Array} Array of { day, count, moods } objects
 */
export const getWeeklyMoodData = () => {
  try {
    const entries = getMoodEntriesLastNDays(7);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weekData = days.map((day) => ({ day, count: 0, moods: {} }));

    entries.forEach((entry) => {
      const dayIndex = new Date(entry.timestamp).getDay();
      weekData[dayIndex].count += 1;
      weekData[dayIndex].moods[entry.mood] = (weekData[dayIndex].moods[entry.mood] || 0) + 1;
    });

    return weekData;
  } catch (error) {
    console.error('Error getting weekly mood data:', error);
    return [];
  }
};

/**
 * Save theme preference to localStorage
 * @param {string} theme - 'dark' or 'light'
 */
export const saveTheme = (theme) => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('Error saving theme:', error);
  }
};

/**
 * Get saved theme preference from localStorage
 * @returns {string} 'dark' or 'light'
 */
export const getSavedTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY) || 'dark';
  } catch (error) {
    console.error('Error getting saved theme:', error);
    return 'dark';
  }
};
