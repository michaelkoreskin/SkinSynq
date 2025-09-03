import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// Set up notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export class NotificationService {
  static async requestPermissions(): Promise<boolean> {
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      
      if (status === "granted" && Platform.OS === "android") {
        // Set up notification channels for Android
        await Notifications.setNotificationChannelAsync("routine-reminders", {
          name: "Routine Reminders",
          importance: Notifications.AndroidImportance.HIGH,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: "#f472b6",
        });
        
        await Notifications.setNotificationChannelAsync("phase-changes", {
          name: "Phase Changes",
          importance: Notifications.AndroidImportance.DEFAULT,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: "#f472b6",
        });
      }
      
      return status === "granted";
    } catch (error) {
      console.error("Error requesting notification permissions:", error);
      return false;
    }
  }

  static async scheduleRoutineReminder(
    type: "morning" | "evening",
    time: string, // HH:MM format
    enabled: boolean
  ): Promise<void> {
    const identifier = `${type}-routine-reminder`;
    
    // Cancel existing notification
    await Notifications.cancelScheduledNotificationAsync(identifier);
    
    if (!enabled) return;

    try {
      const [hours, minutes] = time.split(":").map(Number);
      
      await Notifications.scheduleNotificationAsync({
        identifier,
        content: {
          title: `${type === "morning" ? "Morning" : "Evening"} Routine`,
          body: `Time for your ${type} skincare routine! ✨`,
          data: { type: "routine", routineType: type },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
          hour: hours,
          minute: minutes,
          repeats: true,
        },
      });
    } catch (error) {
      console.error(`Error scheduling ${type} routine reminder:`, error);
    }
  }

  static async schedulePhaseChangeNotification(
    phaseName: string,
    daysUntilChange: number,
    enabled: boolean
  ): Promise<void> {
    const identifier = "phase-change-notification";
    
    // Cancel existing notification
    await Notifications.cancelScheduledNotificationAsync(identifier);
    
    if (!enabled || daysUntilChange <= 0) return;

    try {
      await Notifications.scheduleNotificationAsync({
        identifier,
        content: {
          title: "Cycle Phase Change",
          body: `Your ${phaseName} phase is starting! Time to adjust your skincare routine.`,
          data: { type: "phase-change", phase: phaseName },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: daysUntilChange * 24 * 60 * 60, // Convert days to seconds
        },
      });
    } catch (error) {
      console.error("Error scheduling phase change notification:", error);
    }
  }

  static async cancelAllNotifications(): Promise<void> {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error("Error canceling notifications:", error);
    }
  }

  static async getScheduledNotifications(): Promise<Notifications.NotificationRequest[]> {
    try {
      return await Notifications.getAllScheduledNotificationsAsync();
    } catch (error) {
      console.error("Error getting scheduled notifications:", error);
      return [];
    }
  }
}

// Helper function to update all routine notifications
export async function updateRoutineNotifications(settings: {
  morningRoutineEnabled: boolean;
  morningRoutineTime: string;
  eveningRoutineEnabled: boolean;
  eveningRoutineTime: string;
}): Promise<void> {
  await NotificationService.scheduleRoutineReminder(
    "morning",
    settings.morningRoutineTime,
    settings.morningRoutineEnabled
  );
  
  await NotificationService.scheduleRoutineReminder(
    "evening",
    settings.eveningRoutineTime,
    settings.eveningRoutineEnabled
  );
}

// Deep-linking handler for notification taps
export function handleNotificationResponse(response: Notifications.NotificationResponse, navigation: any) {
  const { data } = response.notification.request.content;
  
  if (data?.type === "routine") {
    // Navigate to Routines tab
    navigation.navigate("Main", {
      screen: "Routines",
      params: { routineType: data.routineType }
    });
  } else if (data?.type === "phase-change") {
    // Navigate to Cycle tab
    navigation.navigate("Main", {
      screen: "Cycle",
      params: { highlightPhase: data.phase }
    });
  }
}

// Set up notification response listener
export function setupNotificationListeners(navigation: any) {
  // Handle notification taps when app is running
  const subscription = Notifications.addNotificationResponseReceivedListener(response => {
    handleNotificationResponse(response, navigation);
  });

  return subscription;
}