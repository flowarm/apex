// sw.js
self.addEventListener('fetch', () => {});
self.addEventListener('push', function(event) {
    let data = {
        title: 'APEX',
        body: 'نسخه جدید وب‌سایت در دسترس قرار گرفت.',
        icon: 'https://cdn-icons-png.flaticon.com/512/733/733553.png',
        url: 'https://flowarm.github.io/apex/index.html'
    };

    if (event.data) {
        try {
            data = {
                ...data,
                ...event.data.json()
            };
        } catch (e) {
            data.body = event.data.text();
        }
    }

    const options = {
        body: data.body,
        icon: data.icon,
        image: data.image,
        badge: data.icon,
        data: {
            url: data.url
        },
        vibrate: [200, 100, 200],
        requireInteraction: true,
        dir: 'rtl',
        lang: 'fa'
    };

    event.waitUntil(
        self.registration.showNotification(
            data.title || 'APEX',
            options
        )
    );
});


/* کلیک روی اعلان */
self.addEventListener('notificationclick', function(event) {
    event.notification.close();

    const targetUrl =
        event.notification.data?.url ||
        'https://flowarm.github.io/apex/index.html';

    event.waitUntil(
        clients.matchAll({
            type: 'window',
            includeUncontrolled: true
        }).then(function(windowClients) {

            for (const client of windowClients) {
                if (client.url.includes('flowarm.github.io/apex')) {
                    return client.focus();
                }
            }

            return clients.openWindow(targetUrl);
        })
    );
});
