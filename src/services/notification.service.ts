import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTIFICATION_PREFERENCE_KEY = 'tasknova_task_reminders';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const getTaskRemindersEnabled = async () => {
  const preference = await AsyncStorage.getItem(
    NOTIFICATION_PREFERENCE_KEY
  );

  return preference === null ? true : preference === 'true';
};

export const setTaskRemindersEnabled = async (enabled: boolean) => {
  await AsyncStorage.setItem(
    NOTIFICATION_PREFERENCE_KEY,
    String(enabled)
  );
};

export const requestNotificationPermission = async () => {
  const { status: existingStatus } =
    await Notifications.getPermissionsAsync();

  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  return finalStatus === 'granted';
};

export const cancelTaskNotification = async (taskId: string) => {
  const scheduledNotifications =
    await Notifications.getAllScheduledNotificationsAsync();

  const matchingNotifications = scheduledNotifications.filter(
    notification => notification.content.data?.taskId === taskId
  );

  await Promise.all(
    matchingNotifications.map(notification =>
      Notifications.cancelScheduledNotificationAsync(
        notification.identifier
      )
    )
  );
};

export const cancelAllTaskNotifications = async () => {
  const scheduledNotifications =
    await Notifications.getAllScheduledNotificationsAsync();

  const taskNotifications = scheduledNotifications.filter(
    notification => notification.content.data?.taskId
  );

  await Promise.all(
    taskNotifications.map(notification =>
      Notifications.cancelScheduledNotificationAsync(
        notification.identifier
      )
    )
  );
};

export const scheduleTaskNotification = async (
  taskId: string,
  title: string,
  dueDate: Date | null
) => {
  await cancelTaskNotification(taskId);

  const remindersEnabled = await getTaskRemindersEnabled();

  if (!remindersEnabled || !dueDate || dueDate.getTime() <= Date.now()) {
    return;
  }

  const hasPermission = await requestNotificationPermission();

  if (!hasPermission) {
    return;
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'TaskNova Reminder',
      body: `It's time for: ${title}`,
      sound: 'default',
      data: { taskId },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: dueDate,
    },
  });
};