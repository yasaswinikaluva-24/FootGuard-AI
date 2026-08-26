import time
import logging

logger = logging.getLogger("FootGuard.AlertNotifier")

class ViolationAlertManager:
    def __init__(self, cooldown_seconds=45):
        self.cooldown_seconds = cooldown_seconds
        self.last_triggered = {}  # {tracking_id: timestamp}

    def should_trigger(self, tracking_id):
        current_time = time.time()
        if tracking_id in self.last_triggered:
            elapsed = current_time - self.last_triggered[tracking_id]
            if elapsed < self.cooldown_seconds:
                return False
        
        self.last_triggered[tracking_id] = current_time
        return True

    def set_cooldown(self, seconds):
        self.cooldown_seconds = seconds
