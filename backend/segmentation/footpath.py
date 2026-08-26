import cv2
import numpy as np
import logging

logger = logging.getLogger("FootGuard.FootpathSegmentation")

class FootpathSegmentor:
    def __init__(self, iou_thresh=0.15):
        self.iou_thresh = iou_thresh

    def check_violation(self, bbox, polygon):
        """
        Check if vehicle bounding box intersects with footpath polygon by > iou_thresh.
        bbox: [x1, y1, x2, y2]
        polygon: numpy array of points [[x, y], ...]
        Returns: (is_violation: bool, overlap_ratio: float)
        """
        x1, y1, x2, y2 = bbox
        bbox_area = max(1, (x2 - x1) * (y2 - y1))

        # Vehicle bottom center & contact points (wheels touch ground)
        bottom_mid = (int((x1 + x2) / 2), y2)
        bottom_left = (x1, y2)
        bottom_right = (x2, y2)

        # Polygon test
        poly_pts = np.array(polygon, dtype=np.int32)
        
        in_poly_mid = cv2.pointPolygonTest(poly_pts, bottom_mid, False) >= 0
        in_poly_left = cv2.pointPolygonTest(poly_pts, bottom_left, False) >= 0
        in_poly_right = cv2.pointPolygonTest(poly_pts, bottom_right, False) >= 0

        # Calculate bounding box mask intersection with polygon
        max_x = max(x2, np.max(poly_pts[:, 0])) + 50
        max_y = max(y2, np.max(poly_pts[:, 1])) + 50

        mask_bbox = np.zeros((max_y, max_x), dtype=np.uint8)
        mask_poly = np.zeros((max_y, max_x), dtype=np.uint8)

        cv2.rectangle(mask_bbox, (x1, y1), (x2, y2), 255, -1)
        cv2.fillPoly(mask_poly, [poly_pts], 255)

        intersection = cv2.bitwise_and(mask_bbox, mask_poly)
        overlap_area = np.count_nonzero(intersection)
        overlap_ratio = round(overlap_area / bbox_area, 3)

        is_violation = (overlap_ratio >= self.iou_thresh) or (in_poly_mid and overlap_ratio > 0.05)
        return is_violation, overlap_ratio
