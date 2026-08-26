import numpy as np
import logging

logger = logging.getLogger("FootGuard.Tracker")

class ByteTrackTracker:
    def __init__(self):
        self.trackers = {}
        self.next_id = 100

    def update(self, detections):
        """
        Assign tracking IDs to detections.
        detections: list of dicts with 'bbox', 'class_name', 'confidence'
        Returns updated detections with 'tracking_id'
        """
        updated = []
        for det in detections:
            bbox = det["bbox"]
            # Simple centroid assignment or ID generation
            matched_id = None
            cx, cy = (bbox[0] + bbox[2]) / 2, (bbox[1] + bbox[3]) / 2
            
            for tid, tinfo in self.trackers.items():
                tcx, tcy = tinfo["centroid"]
                dist = np.sqrt((cx - tcx)**2 + (cy - tcy)**2)
                if dist < 60 and det["class_name"] == tinfo["class_name"]:
                    matched_id = tid
                    self.trackers[tid] = {"centroid": (cx, cy), "class_name": det["class_name"]}
                    break
            
            if matched_id is None:
                self.next_id += 1
                matched_id = f"TRK-{self.next_id}"
                self.trackers[matched_id] = {"centroid": (cx, cy), "class_name": det["class_name"]}
                
            det["tracking_id"] = matched_id
            updated.append(det)
            
        return updated
