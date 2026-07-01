import notifee, {
  AndroidImportance,
  TriggerType,
  TimestampTrigger,
} from '@notifee/react-native';
import {Platform} from 'react-native';

const CHANNEL_ID = 'financial-freedom-tracker';

export const initNotifications = async (): Promise<void> => {
  if (Platform.OS === 'android') {
    await notifee.createChannel({
      id: CHANNEL_ID,
      name: 'Financial Freedom Tracker',
      importance: AndroidImportance.HIGH,
    });
  }
  await notifee.requestPermission();
};

export const showDailyLimitAlert = async (
  amount: number,
  limit: number,
): Promise<void> => {
  await notifee.displayNotification({
    title: 'Daily Limit Exceeded',
    body: `Today's spending (₹${amount}) exceeded ₹${limit} limit`,
    android: {
      channelId: CHANNEL_ID,
      importance: AndroidImportance.HIGH,
      pressAction: {id: 'default'},
    },
  });
};

export const scheduleDailyReminder = async (
  time: string,
): Promise<void> => {
  const [hours, minutes] = time.split(':').map(Number);
  const now = new Date();
  const triggerDate = new Date();
  triggerDate.setHours(hours, minutes, 0, 0);
  if (triggerDate <= now) {
    triggerDate.setDate(triggerDate.getDate() + 1);
  }

  const trigger: TimestampTrigger = {
    type: TriggerType.TIMESTAMP,
    timestamp: triggerDate.getTime(),
    repeatFrequency: 1,
  };

  await notifee.createTriggerNotification(
    {
      title: 'Daily Reminder',
      body: "Add today's expenses",
      android: {channelId: CHANNEL_ID},
    },
    trigger,
  );
};

export const scheduleMonthlyReminder = async (day: number): Promise<void> => {
  const now = new Date();
  const triggerDate = new Date(now.getFullYear(), now.getMonth(), day, 9, 0, 0);
  if (triggerDate <= now) {
    triggerDate.setMonth(triggerDate.getMonth() + 1);
  }

  const trigger: TimestampTrigger = {
    type: TriggerType.TIMESTAMP,
    timestamp: triggerDate.getTime(),
    repeatFrequency: 2,
  };

  await notifee.createTriggerNotification(
    {
      title: 'Monthly Reminder',
      body: 'Review your budget for this month',
      android: {channelId: CHANNEL_ID},
    },
    trigger,
  );
};

export const scheduleInvestmentReminder = async (
  day: number,
): Promise<void> => {
  const now = new Date();
  const triggerDate = new Date(now.getFullYear(), now.getMonth(), day, 10, 0, 0);
  if (triggerDate <= now) {
    triggerDate.setMonth(triggerDate.getMonth() + 1);
  }

  const trigger: TimestampTrigger = {
    type: TriggerType.TIMESTAMP,
    timestamp: triggerDate.getTime(),
    repeatFrequency: 2,
  };

  await notifee.createTriggerNotification(
    {
      title: 'Investment Reminder',
      body: 'Update your portfolio values',
      android: {channelId: CHANNEL_ID},
    },
    trigger,
  );
};

export const cancelAllReminders = async (): Promise<void> => {
  await notifee.cancelAllNotifications();
};
