export async function requestFocusNotificationPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }

  if (Notification.permission === 'granted' || Notification.permission === 'denied') {
    return Notification.permission;
  }

  try {
    return await Notification.requestPermission();
  } catch {
    return 'denied';
  }
}

export function showFocusCompleteNotification(topicLabel?: string): void {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return;
  }

  if (Notification.permission !== 'granted') {
    return;
  }

  const bodyText = topicLabel
    ? `أحسنت! انتهى وقت التركيز على "${topicLabel}".`
    : 'أحسنت! انتهى وقت جلسة التركيز.';

  try {
    new Notification('انتهى وقت التركيز 🎉', {
      body: bodyText,
      icon: '/pwa-192x192.png',
      dir: 'rtl',
      lang: 'ar',
    });
  } catch {
    // Ignore errors on browsers that restrict Notification constructor
  }
}