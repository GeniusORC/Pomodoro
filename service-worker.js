// 缓存版本标识
const CACHE_VERSION = 'v1.0.0';
const CACHE_NAME = `pomodoro-app-${CACHE_VERSION}`;

// 需要缓存的资源列表
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/service-worker.js',
  // 外部资源缓存
  'https://cdn.tailwindcss.com',
  'https://cdn.jsdelivr.net/npm/font-awesome@4.7.0/css/font-awesome.min.css'
];

// 安装Service Worker并缓存资源
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('打开缓存');
        // 使用addAll批量缓存资源
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        // 强制激活新版本，不等待旧版本关闭
        return self.skipWaiting();
      })
  );
});

// 激活Service Worker并清理旧缓存
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        // 删除所有不在白名单中的缓存
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheWhitelist.indexOf(cacheName) === -1) {
              console.log('删除旧缓存:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        // 立即接管所有客户端
        return self.clients.claim();
      })
  );
});

// 处理资源请求，实现缓存优先策略
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // 如果在缓存中找到匹配的资源，则返回缓存
        if (response) {
          return response;
        }
        
        // 否则从网络请求资源
        return fetch(event.request)
          .then((response) => {
            // 检查响应是否有效
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            
            // 克隆响应，一份返回给浏览器，一份存入缓存
            const responseToCache = response.clone();
            
            caches.open(CACHE_NAME)
              .then((cache) => {
                // 缓存新的响应
                cache.put(event.request, responseToCache);
              });
            
            return response;
          })
          .catch(() => {
            // 网络请求失败时的回退策略
            // 对于HTML请求，返回缓存的index.html
            if (event.request.headers.get('accept').includes('text/html')) {
              return caches.match('/index.html');
            }
          });
      })
  );
});

// 处理推送通知
self.addEventListener('push', (event) => {
  if (!event.data) return;
  
  try {
    const data = event.data.json();
    const options = {
      body: data.body || '番茄时间到！',
      icon: '/images/icon-192x192.png',
      badge: '/images/icon-72x72.png',
      vibrate: [100, 50, 100],
      data: {
        url: data.url || '/'
      }
    };
    
    event.waitUntil(
      self.registration.showNotification(data.title || '番茄时间', options)
    );
  } catch (error) {
    console.error('处理推送通知失败:', error);
    
    // 使用默认通知
    const options = {
      body: '番茄时间到！',
      icon: '/images/icon-192x192.png',
      badge: '/images/icon-72x72.png',
      vibrate: [100, 50, 100]
    };
    
    event.waitUntil(
      self.registration.showNotification('番茄时间', options)
    );
  }
});

// 处理通知点击事件
self.addEventListener('notificationclick', (event) => {
  // 关闭通知
  event.notification.close();
  
  // 打开应用或特定页面
  event.waitUntil(
    clients.matchAll({ type: 'window' })
      .then((windowClients) => {
        // 如果已有打开的窗口，则聚焦
        for (const client of windowClients) {
          if (client.url === event.notification.data?.url || '/' && 'focus' in client) {
            return client.focus();
          }
        }
        // 否则打开新窗口
        if (clients.openWindow) {
          return clients.openWindow(event.notification.data?.url || '/');
        }
      })
  );
});

// 后台同步（用于同步统计数据）
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-pomodoro-data') {
    event.waitUntil(syncPomodoroData());
  }
});

// 同步番茄数据的函数（示例）
async function syncPomodoroData() {
  try {
    // 这里可以实现数据同步逻辑
    console.log('正在同步番茄数据...');
    // 实际项目中可能会发送数据到服务器
    return Promise.resolve();
  } catch (error) {
    console.error('同步数据失败:', error);
    return Promise.reject(error);
  }
}