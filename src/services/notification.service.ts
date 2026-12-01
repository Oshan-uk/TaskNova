import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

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

export const scheduleTaskNotification = async (
  taskId: string,
  title: string,
  dueDate: Date | null
) => {
  await cancelTaskNotification(taskId);

  if (!dueDate || dueDate.getTime() <= Date.now()) {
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