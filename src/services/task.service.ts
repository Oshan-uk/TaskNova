import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';

import { auth, db } from '@/config/firebase';
import {
  cancelTaskNotification,
  scheduleTaskNotification,
} from '@/services/notification.service';

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  priority: string;
  completed: boolean;
  dueDate: Timestamp | null;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface TaskInput {
  title: string;
  description: string;
  category: string;
  priority: string;
  dueDate: Date | null;
}

const tasksCollection = collection(db, 'tasks');

export const createTask = async (taskData: TaskInput) => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error('You must be logged in to create a task.');
  }

  const docRef = await addDoc(tasksCollection, {
    ...taskData,
    userId: user.uid,
    completed: false,
    dueDate: taskData.dueDate
      ? Timestamp.fromDate(taskData.dueDate)
      : null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await scheduleTaskNotification(
      docRef.id,
      taskData.title,
      taskData.dueDate
    );
  } catch (error) {
    console.error('Unable to schedule task notification:', error);
  }

  return docRef.id;
};

export const getTasks = async (): Promise<Task[]> => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error('You must be logged in to view tasks.');
  }

  const tasksQuery = query(
    tasksCollection,
    where('userId', '==', user.uid)
  );

  const snapshot = await getDocs(tasksQuery);

  const tasks = snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  })) as Task[];

  return tasks.sort((a, b) => {
    const dateA = a.createdAt?.toMillis() ?? 0;
    const dateB = b.createdAt?.toMillis() ?? 0;

    return dateB - dateA;
  });
};

export const updateTask = async (
  taskId: string,
  taskData: Partial<TaskInput> & { completed?: boolean }
) => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error('You must be logged in to update a task.');
  }

  const taskRef = doc(db, 'tasks', taskId);
  const existingTask = await getDoc(taskRef);

  if (!existingTask.exists() || existingTask.data().userId !== user.uid) {
    throw new Error('Task not found or access denied.');
  }

  const currentTask = existingTask.data();

  const updates = {
    ...taskData,
    ...(taskData.dueDate !== undefined && {
      dueDate: taskData.dueDate
        ? Timestamp.fromDate(taskData.dueDate)
        : null,
    }),
    updatedAt: serverTimestamp(),
  };

  await updateDoc(taskRef, updates);

  if (taskData.completed === true) {
    try {
      await cancelTaskNotification(taskId);
    } catch (error) {
      console.error('Unable to cancel task notification:', error);
    }

    return;
  }

  const updatedTitle = taskData.title ?? currentTask.title;

  const updatedDueDate =
    taskData.dueDate !== undefined
      ? taskData.dueDate
      : currentTask.dueDate?.toDate() ?? null;

  if (taskData.completed === false || taskData.dueDate !== undefined || taskData.title !== undefined) {
    try {
      await scheduleTaskNotification(
        taskId,
        updatedTitle,
        updatedDueDate
      );
    } catch (error) {
      console.error('Unable to update task notification:', error);
    }
  }
};

export const deleteTask = async (taskId: string) => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error('You must be logged in to delete a task.');
  }

  const taskRef = doc(db, 'tasks', taskId);
  const existingTask = await getDoc(taskRef);

  if (!existingTask.exists() || existingTask.data().userId !== user.uid) {
    throw new Error('Task not found or access denied.');
  }

  await deleteDoc(taskRef);

  try {
    await cancelTaskNotification(taskId);
  } catch (error) {
    console.error('Unable to cancel task notification:', error);
  }
};
