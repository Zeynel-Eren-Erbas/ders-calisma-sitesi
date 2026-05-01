import { useState, useEffect } from 'react';
import { doc, onSnapshot, setDoc, serverTimestamp, increment, arrayUnion, collection, query, where } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { format } from 'date-fns';
import { handleFirestoreError, OperationType } from '../lib/firestoreErrors';

export interface DailyData {
  questionCounts: Record<string, number>;
  pomodoroMinutes: number;
  completedTopicIds: string[];
}

export interface TopicProgress {
  id: string;
  userId: string;
  examType: string;
  topicId: string;
  completed: boolean;
}

export const useFirebaseData = () => {
  const { user, selectedExam, selectedDate } = useAuth();
  const [dailyData, setDailyData] = useState<DailyData | null>(null);
  const [allTopics, setAllTopics] = useState<TopicProgress[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user || !selectedExam) return;

    // Global topic progress subscription (across all time)
    const tQuery = query(
      collection(db, 'topicProgress'), 
      where('userId', '==', user.uid),
      where('examType', '==', selectedExam)
    );
    const unsubscribeAllTopics = onSnapshot(tQuery, (snapshot) => {
      setAllTopics(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TopicProgress)));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'topicProgress');
    });

    return () => unsubscribeAllTopics();
  }, [user, selectedExam]);

  useEffect(() => {
    if (!user || !selectedExam || !selectedDate) {
      setDailyData(null);
      return;
    }

    setLoading(true);
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    const docRef = doc(db, 'users', user.uid, 'exams', selectedExam, 'dailyData', dateStr);

    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setDailyData({
          questionCounts: data.questionCounts || {},
          pomodoroMinutes: data.pomodoroMinutes || 0,
          completedTopicIds: data.completedTopicIds || []
        });
      } else {
        setDailyData({
          questionCounts: {},
          pomodoroMinutes: 0,
          completedTopicIds: []
        });
      }
      setLoading(false);
    }, (error) => {
      setLoading(false);
      handleFirestoreError(error, OperationType.GET, `users/${user.uid}/exams/${selectedExam}/dailyData/${dateStr}`);
    });

    return () => unsubscribe();
  }, [user, selectedExam, selectedDate]);

  const addDailyQuestionLog = async (subject: string, count: number) => {
    if (!user || !selectedExam || !selectedDate) return;
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    const docRef = doc(db, 'users', user.uid, 'exams', selectedExam, 'dailyData', dateStr);

    try {
      await setDoc(docRef, {
        [`questionCounts.${subject}`]: increment(count),
        updatedAt: serverTimestamp()
      }, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/exams/${selectedExam}/dailyData/${dateStr}`);
    }
  };

  const addDailyPomodoro = async (minutes: number) => {
    if (!user || !selectedExam || !selectedDate) return;
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    const docRef = doc(db, 'users', user.uid, 'exams', selectedExam, 'dailyData', dateStr);

    try {
      await setDoc(docRef, {
        pomodoroMinutes: increment(minutes),
        updatedAt: serverTimestamp()
      }, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/exams/${selectedExam}/dailyData/${dateStr}`);
    }
  };

  const markTopicCompletedOnDate = async (topicId: string, subject: string, grade: number, currentCompleted: boolean) => {
    if (!user || !selectedExam || !selectedDate) return;
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    const docRef = doc(db, 'users', user.uid, 'exams', selectedExam, 'dailyData', dateStr);

    try {
      // If we are marking as completed
      if (!currentCompleted) {
        await setDoc(docRef, {
          completedTopicIds: arrayUnion(topicId),
          updatedAt: serverTimestamp()
        }, { merge: true });
      }
      
      // Always update global progress
      const globalProgressId = `${user.uid}_${selectedExam}_${topicId}`;
      await setDoc(doc(db, 'topicProgress', globalProgressId), {
        userId: user.uid,
        examType: selectedExam,
        topicId,
        subject,
        grade,
        completed: !currentCompleted,
        updatedAt: serverTimestamp()
      }, { merge: true });
    } catch (error) {
       handleFirestoreError(error, OperationType.WRITE, `topicProgress or dailyData`);
    }
  };

  return {
    dailyData,
    allTopics,
    loading,
    addDailyQuestionLog,
    addDailyPomodoro,
    markTopicCompletedOnDate
  };
};