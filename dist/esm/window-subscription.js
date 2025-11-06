"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WindowSubscription = void 0;
class WindowSubscription {
    subscriptions = new Map();
    connect() { }
    subscribe(channel, event, handler) {
        const fullEvent = `${channel}:${event}`;
        if (!this.subscriptions.has(channel)) {
            this.subscriptions.set(channel, new Map());
        }
        const channelSubs = this.subscriptions.get(channel);
        if (!channelSubs.has(event)) {
            const wrapper = (e) => {
                if (e instanceof CustomEvent) {
                    handler(e.detail);
                }
            };
            channelSubs.set(event, { handler, wrapper });
            window.addEventListener(fullEvent, wrapper);
        }
    }
    unsubscribe(channel) {
        if (this.subscriptions.has(channel)) {
            const channelSubs = this.subscriptions.get(channel);
            for (const [event, { wrapper }] of channelSubs) {
                const fullEvent = `${channel}:${event}`;
                window.removeEventListener(fullEvent, wrapper);
            }
            this.subscriptions.delete(channel);
        }
    }
    disconnect() {
        for (const channel of this.subscriptions.keys()) {
            this.unsubscribe(channel);
        }
    }
}
exports.WindowSubscription = WindowSubscription;
//# sourceMappingURL=window-subscription.js.map