/* 가슈 서비스워커
 * - 캐시는 하지 않는다(배포 직후 예전 화면이 남는 문제를 피하기 위해).
 * - 일정 알림을 누르면 열려 있는 가슈 화면으로 돌아가거나 새로 연다.
 */
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].url.indexOf("trip.html") >= 0 && "focus" in list[i]) return list[i].focus();
      }
      if (list.length && "focus" in list[0]) return list[0].focus();
      if (self.clients.openWindow) return self.clients.openWindow("./trip.html");
    })
  );
});
