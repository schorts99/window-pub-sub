"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WindowPublisher = void 0;
class WindowPublisher {
    async publish(channel, event, payload) {
        const fullEvent = `${channel}:${event}`;
        window.dispatchEvent(new CustomEvent(fullEvent, { detail: payload }));
    }
}
exports.WindowPublisher = WindowPublisher;
//# sourceMappingURL=window-publisher.js.map