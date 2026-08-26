import cv2
import numpy as np
import logging

logger = logging.getLogger("FootGuard.PlateDetection")

class LicensePlateDetector:
    def __init__(self):
        pass

    def detect_plate(self, vehicle_crop):
        """
        Detects license plate region in vehicle crop.
        Returns license plate image crop or original bottom region fallback.
        """
        if vehicle_crop is None or vehicle_crop.size == 0:
            return None
        
        h, w = vehicle_crop.shape[:2]
        # License plates are generally located in the bottom 40% of the vehicle bbox
        plate_crop = vehicle_crop[int(h * 0.5):h, int(w * 0.15):int(w * 0.85)]
        return plate_crop
