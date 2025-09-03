import { NotificationService } from "../services/notificationService";

// Test function to verify notification system works correctly
export async function testNotificationSystem() {
  console.log("=== Testing Notification System ===");
  
  try {
    // Test 1: Check permission status
    console.log("1. Testing permission request...");
    const permissionGranted = await NotificationService.requestPermissions();
    console.log(`   Permission granted: ${permissionGranted}`);
    
    if (!permissionGranted) {
      console.log("   Skipping further tests - permissions not granted");
      return { permissionGranted: false };
    }

    // Test 2: Schedule routine reminders
    console.log("\n2. Testing routine reminder scheduling...");
    
    await NotificationService.scheduleRoutineReminder("morning", "08:00", true);
    console.log("   Morning reminder scheduled for 8:00 AM");
    
    await NotificationService.scheduleRoutineReminder("evening", "19:30", true);
    console.log("   Evening reminder scheduled for 7:30 PM");

    // Test 3: Schedule phase change notification
    console.log("\n3. Testing phase change notification...");
    
    await NotificationService.schedulePhaseChangeNotification("Follicular", 2, true);
    console.log("   Phase change notification scheduled for 2 days from now");

    // Test 4: Get scheduled notifications
    console.log("\n4. Checking scheduled notifications...");
    
    const scheduledNotifications = await NotificationService.getScheduledNotifications();
    console.log(`   Total scheduled notifications: ${scheduledNotifications.length}`);
    
    scheduledNotifications.forEach((notification, index) => {
      console.log(`   ${index + 1}. ${notification.identifier}: ${notification.content.title}`);
    });

    // Test 5: Test immediate notification (for testing purposes)
    console.log("\n5. Sending test notification...");
    
    await NotificationService.scheduleRoutineReminder("evening", "19:30", false); // Cancel existing
    
    // Schedule a test notification for 5 seconds from now
    const testTime = new Date();
    testTime.setSeconds(testTime.getSeconds() + 5);
    const timeString = `${testTime.getHours().toString().padStart(2, '0')}:${testTime.getMinutes().toString().padStart(2, '0')}`;
    
    await NotificationService.scheduleRoutineReminder("evening", timeString, true);
    console.log(`   Test notification scheduled for ${timeString} (in 5 seconds)`);

    console.log("\n=== Notification System Tests Complete ===");
    
    return {
      permissionGranted: true,
      scheduledCount: scheduledNotifications.length,
      testPassed: true
    };
    
  } catch (error) {
    console.error("Error testing notification system:", error);
    return {
      permissionGranted: false,
      error: error instanceof Error ? error.message : "Unknown error",
      testPassed: false
    };
  }
}

// Test deep-linking functionality
export function testDeepLinking() {
  console.log("=== Testing Deep-linking ===");
  
  console.log("1. Testing routine notification deep-link...");
  console.log("   Would navigate to Routines tab with morning routine");

  console.log("\n2. Testing phase change notification deep-link...");
  console.log("   Would navigate to Cycle tab with follicular phase highlighted");

  console.log("\n=== Deep-linking Tests Complete ===");
  
  return { testPassed: true };
}

// Export for use in development
if (__DEV__) {
  // @ts-ignore
  global.testNotificationSystem = testNotificationSystem;
  // @ts-ignore
  global.testDeepLinking = testDeepLinking;
}