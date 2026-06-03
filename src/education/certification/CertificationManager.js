/**
 * Certification Manager
 * Manages certification progress, history, analytics, and achievements
 */

import { aclsQuestions } from './data/acls-questions.js';
import { blsQuestions } from './data/bls-questions.js';
import { palsQuestions } from './data/pals-questions.js';

export class CertificationManager {
  constructor() {
    this.certifications = {
      ACLS: {
        name: 'Advanced Cardiovascular Life Support',
        abbreviation: 'ACLS',
        questions: aclsQuestions,
        passingScore: 84,
        timeLimit: 3600, // 60 minutes
        description: 'Advanced training for healthcare professionals in cardiac emergencies'
      },
      BLS: {
        name: 'Basic Life Support',
        abbreviation: 'BLS',
        questions: blsQuestions,
        passingScore: 80,
        timeLimit: 1800, // 30 minutes
        description: 'Essential CPR and emergency cardiovascular care skills'
      },
      PALS: {
        name: 'Pediatric Advanced Life Support',
        abbreviation: 'PALS',
        questions: palsQuestions,
        passingScore: 84,
        timeLimit: 3600, // 60 minutes
        description: 'Advanced pediatric emergency care and resuscitation'
      }
    };

    this.loadProgress();
  }

  /**
   * Get certification info
   */
  getCertification(certType) {
    return this.certifications[certType] || null;
  }

  getAllCertifications() {
    return Object.values(this.certifications);
  }

  /**
   * Progress tracking
   */
  saveQuizResult(certType, results) {
    const key = `cert_${certType}_history`;
    const history = JSON.parse(localStorage.getItem(key) || '[]');
    
    const attempt = {
      ...results,
      certType,
      attemptNumber: history.length + 1,
      date: new Date().toISOString()
    };

    history.push(attempt);
    localStorage.setItem(key, JSON.stringify(history));

    // Update best score
    this.updateBestScore(certType, results.score);

    // Check for achievements
    this.checkAchievements(certType, attempt);

    return attempt;
  }

  getQuizHistory(certType) {
    const key = `cert_${certType}_history`;
    return JSON.parse(localStorage.getItem(key) || '[]');
  }

  getAllHistory() {
    const allHistory = [];
    Object.keys(this.certifications).forEach(certType => {
      const history = this.getQuizHistory(certType);
      allHistory.push(...history);
    });
    return allHistory.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  clearHistory(certType) {
    if (certType) {
      localStorage.removeItem(`cert_${certType}_history`);
      localStorage.removeItem(`cert_${certType}_best`);
    } else {
      // Clear all
      Object.keys(this.certifications).forEach(type => {
        localStorage.removeItem(`cert_${type}_history`);
        localStorage.removeItem(`cert_${type}_best`);
      });
    }
  }

  /**
   * Best scores
   */
  updateBestScore(certType, score) {
    const key = `cert_${certType}_best`;
    const current = parseFloat(localStorage.getItem(key) || '0');
    
    if (score > current) {
      localStorage.setItem(key, score.toString());
      return true; // New record
    }
    return false;
  }

  getBestScore(certType) {
    const key = `cert_${certType}_best`;
    return parseFloat(localStorage.getItem(key) || '0');
  }

  getAllBestScores() {
    const scores = {};
    Object.keys(this.certifications).forEach(certType => {
      scores[certType] = this.getBestScore(certType);
    });
    return scores;
  }

  /**
   * Statistics and analytics
   */
  getStatistics(certType) {
    const history = this.getQuizHistory(certType);
    
    if (history.length === 0) {
      return {
        totalAttempts: 0,
        averageScore: 0,
        bestScore: 0,
        passRate: 0,
        totalTimeSpent: 0,
        averageTimePerAttempt: 0,
        improvementTrend: 0,
        categoryStrengths: {},
        categoryWeaknesses: {},
        recentPerformance: []
      };
    }

    const totalAttempts = history.length;
    const scores = history.map(h => h.score);
    const averageScore = scores.reduce((a, b) => a + b, 0) / totalAttempts;
    const bestScore = Math.max(...scores);
    const passed = history.filter(h => h.passed).length;
    const passRate = (passed / totalAttempts) * 100;
    const totalTimeSpent = history.reduce((sum, h) => sum + h.timeSpent, 0);
    const averageTimePerAttempt = totalTimeSpent / totalAttempts;

    // Calculate improvement trend (last 5 vs first 5)
    let improvementTrend = 0;
    if (totalAttempts >= 2) {
      const recentScores = scores.slice(-Math.min(5, totalAttempts));
      const earlyScores = scores.slice(0, Math.min(5, totalAttempts));
      const recentAvg = recentScores.reduce((a, b) => a + b, 0) / recentScores.length;
      const earlyAvg = earlyScores.reduce((a, b) => a + b, 0) / earlyScores.length;
      improvementTrend = recentAvg - earlyAvg;
    }

    // Category analysis
    const categoryStats = {};
    history.forEach(attempt => {
      Object.entries(attempt.categoryStats || {}).forEach(([category, stats]) => {
        if (!categoryStats[category]) {
          categoryStats[category] = { total: 0, correct: 0 };
        }
        categoryStats[category].total += stats.total;
        categoryStats[category].correct += stats.correct;
      });
    });

    const categoryPerformance = {};
    Object.entries(categoryStats).forEach(([category, stats]) => {
      categoryPerformance[category] = (stats.correct / stats.total) * 100;
    });

    const sortedCategories = Object.entries(categoryPerformance)
      .sort((a, b) => b[1] - a[1]);

    const categoryStrengths = Object.fromEntries(sortedCategories.slice(0, 3));
    const categoryWeaknesses = Object.fromEntries(sortedCategories.slice(-3).reverse());

    // Recent performance (last 10 attempts)
    const recentPerformance = history.slice(-10).map(h => ({
      date: h.date,
      score: h.score,
      passed: h.passed
    }));

    return {
      totalAttempts,
      averageScore: Math.round(averageScore * 10) / 10,
      bestScore,
      passRate: Math.round(passRate * 10) / 10,
      totalTimeSpent,
      averageTimePerAttempt: Math.round(averageTimePerAttempt),
      improvementTrend: Math.round(improvementTrend * 10) / 10,
      categoryStrengths,
      categoryWeaknesses,
      categoryPerformance,
      recentPerformance
    };
  }

  getOverallStatistics() {
    const allStats = {};
    Object.keys(this.certifications).forEach(certType => {
      allStats[certType] = this.getStatistics(certType);
    });

    const totalAttempts = Object.values(allStats).reduce((sum, s) => sum + s.totalAttempts, 0);
    const totalTimeSpent = Object.values(allStats).reduce((sum, s) => sum + s.totalTimeSpent, 0);

    return {
      byType: allStats,
      totalAttempts,
      totalTimeSpent,
      averageTimePerAttempt: totalAttempts > 0 ? totalTimeSpent / totalAttempts : 0
    };
  }

  /**
   * Achievements system
   */
  checkAchievements(certType, attempt) {
    const achievements = this.getAchievements();
    const newAchievements = [];

    // First attempt
    if (attempt.attemptNumber === 1) {
      newAchievements.push(this.unlockAchievement('first_attempt', certType));
    }

    // Perfect score
    if (attempt.score === 100) {
      newAchievements.push(this.unlockAchievement('perfect_score', certType));
    }

    // First pass
    if (attempt.passed && !achievements.some(a => a.id === `first_pass_${certType}`)) {
      newAchievements.push(this.unlockAchievement('first_pass', certType));
    }

    // Speed demon (complete in under half time limit)
    const cert = this.certifications[certType];
    if (cert.timeLimit && attempt.timeSpent < (cert.timeLimit * 1000 / 2)) {
      newAchievements.push(this.unlockAchievement('speed_demon', certType));
    }

    // Persistent (10 attempts)
    if (attempt.attemptNumber === 10) {
      newAchievements.push(this.unlockAchievement('persistent', certType));
    }

    // Master (5 consecutive passes)
    const history = this.getQuizHistory(certType);
    const lastFive = history.slice(-5);
    if (lastFive.length === 5 && lastFive.every(h => h.passed)) {
      newAchievements.push(this.unlockAchievement('master', certType));
    }

    // All certifications passed
    const allPassed = Object.keys(this.certifications).every(type => {
      const hist = this.getQuizHistory(type);
      return hist.some(h => h.passed);
    });
    if (allPassed) {
      newAchievements.push(this.unlockAchievement('triple_certified'));
    }

    return newAchievements.filter(a => a !== null);
  }

  unlockAchievement(type, certType = null) {
    const achievements = this.getAchievements();
    const id = certType ? `${type}_${certType}` : type;

    // Check if already unlocked
    if (achievements.some(a => a.id === id)) {
      return null;
    }

    const achievementData = this.getAchievementData(type, certType);
    const achievement = {
      ...achievementData,
      id,
      unlockedAt: new Date().toISOString()
    };

    achievements.push(achievement);
    localStorage.setItem('cert_achievements', JSON.stringify(achievements));

    return achievement;
  }

  getAchievementData(type, certType) {
    const templates = {
      first_attempt: {
        name: `First ${certType} Attempt`,
        description: `Completed your first ${certType} practice quiz`,
        icon: '🎯',
        points: 10
      },
      perfect_score: {
        name: `${certType} Perfect Score`,
        description: `Achieved 100% on ${certType} quiz`,
        icon: '💯',
        points: 50
      },
      first_pass: {
        name: `${certType} Certified`,
        description: `Passed ${certType} certification exam`,
        icon: '✅',
        points: 100
      },
      speed_demon: {
        name: `${certType} Speed Demon`,
        description: `Completed ${certType} quiz in record time`,
        icon: '⚡',
        points: 25
      },
      persistent: {
        name: `${certType} Persistence`,
        description: `Completed 10 ${certType} practice quizzes`,
        icon: '🔥',
        points: 30
      },
      master: {
        name: `${certType} Master`,
        description: `Passed 5 consecutive ${certType} quizzes`,
        icon: '👑',
        points: 75
      },
      triple_certified: {
        name: 'Triple Certified',
        description: 'Passed all three certifications (ACLS, BLS, PALS)',
        icon: '🏆',
        points: 200
      }
    };

    return templates[type] || { name: 'Unknown', description: '', icon: '❓', points: 0 };
  }

  getAchievements() {
    return JSON.parse(localStorage.getItem('cert_achievements') || '[]');
  }

  getTotalPoints() {
    const achievements = this.getAchievements();
    return achievements.reduce((sum, a) => sum + (a.points || 0), 0);
  }

  /**
   * Study recommendations
   */
  getStudyRecommendations(certType) {
    const stats = this.getStatistics(certType);
    const recommendations = [];

    // No attempts yet
    if (stats.totalAttempts === 0) {
      return [{
        priority: 'high',
        category: 'Getting Started',
        suggestion: 'Take your first practice quiz to identify areas for improvement',
        action: 'start_quiz'
      }];
    }

    // Low pass rate
    if (stats.passRate < 50) {
      recommendations.push({
        priority: 'high',
        category: 'Overall Performance',
        suggestion: 'Review fundamental concepts before attempting more quizzes',
        action: 'review_basics'
      });
    }

    // Weak categories
    Object.entries(stats.categoryWeaknesses).forEach(([category, score]) => {
      if (score < 70) {
        recommendations.push({
          priority: 'high',
          category,
          suggestion: `Focus on ${category} - current performance: ${Math.round(score)}%`,
          action: 'study_category',
          data: { category }
        });
      }
    });

    // Time management
    const cert = this.certifications[certType];
    if (cert.timeLimit && stats.averageTimePerAttempt > (cert.timeLimit * 1000 * 1.2)) {
      recommendations.push({
        priority: 'medium',
        category: 'Time Management',
        suggestion: 'Practice with time limits to improve speed',
        action: 'timed_practice'
      });
    }

    // Improvement plateau
    if (stats.improvementTrend < 0 && stats.totalAttempts >= 5) {
      recommendations.push({
        priority: 'medium',
        category: 'Study Strategy',
        suggestion: 'Try different study methods - your scores have plateaued',
        action: 'change_strategy'
      });
    }

    // Ready for exam
    if (stats.passRate >= 80 && stats.averageScore >= cert.passingScore + 5) {
      recommendations.push({
        priority: 'low',
        category: 'Certification Ready',
        suggestion: 'You\'re ready! Take a full certification exam',
        action: 'take_exam'
      });
    }

    return recommendations.sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  }

  /**
   * Progress tracking
   */
  loadProgress() {
    // Progress is loaded from localStorage on demand
  }

  saveProgress() {
    // Progress is saved automatically with each quiz result
  }

  /**
   * Export data
   */
  exportData(format = 'json') {
    const data = {
      certifications: this.certifications,
      history: this.getAllHistory(),
      bestScores: this.getAllBestScores(),
      achievements: this.getAchievements(),
      statistics: this.getOverallStatistics(),
      exportDate: new Date().toISOString()
    };

    if (format === 'json') {
      return JSON.stringify(data, null, 2);
    }

    if (format === 'csv') {
      return this.convertToCSV(data.history);
    }

    return data;
  }

  convertToCSV(history) {
    if (history.length === 0) return '';

    const headers = ['Date', 'Certification', 'Score', 'Passed', 'Time (min)', 'Correct', 'Incorrect'];
    const rows = history.map(h => [
      new Date(h.date).toLocaleDateString(),
      h.certType,
      h.score,
      h.passed ? 'Yes' : 'No',
      Math.round(h.timeSpent / 60000),
      h.correct,
      h.incorrect
    ]);

    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }

  /**
   * Import data
   */
  importData(jsonData) {
    try {
      const data = JSON.parse(jsonData);
      
      // Import history
      if (data.history) {
        Object.keys(this.certifications).forEach(certType => {
          const certHistory = data.history.filter(h => h.certType === certType);
          if (certHistory.length > 0) {
            localStorage.setItem(`cert_${certType}_history`, JSON.stringify(certHistory));
          }
        });
      }

      // Import best scores
      if (data.bestScores) {
        Object.entries(data.bestScores).forEach(([certType, score]) => {
          localStorage.setItem(`cert_${certType}_best`, score.toString());
        });
      }

      // Import achievements
      if (data.achievements) {
        localStorage.setItem('cert_achievements', JSON.stringify(data.achievements));
      }

      return { success: true, message: 'Data imported successfully' };
    } catch (error) {
      return { success: false, message: 'Failed to import data: ' + error.message };
    }
  }
}

// Made with Bob
