"""
Utility functions for CaddyWizardAI
"""
import math

def calculate_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """
    Calculate distance between two GPS coordinates using Haversine formula
    Returns distance in yards
    """
    # Earth radius in miles
    R = 3959.0

    # Convert to radians
    lat1_rad = math.radians(lat1)
    lon1_rad = math.radians(lon1)
    lat2_rad = math.radians(lat2)
    lon2_rad = math.radians(lon2)

    # Haversine formula
    dlat = lat2_rad - lat1_rad
    dlon = lon2_rad - lon1_rad

    a = math.sin(dlat/2)**2 + math.cos(lat1_rad) * math.cos(lat2_rad) * math.sin(dlon/2)**2
    c = 2 * math.asin(math.sqrt(a))

    distance_miles = R * c
    distance_yards = distance_miles * 1760  # Convert miles to yards

    return round(distance_yards, 1)

def adjust_distance_for_elevation(distance: float, elevation_change: float) -> float:
    """
    Adjust distance for elevation change
    elevation_change in feet (positive = uphill, negative = downhill)
    Returns adjusted distance in yards
    """
    # Rule of thumb: add/subtract 1 yard per 3 feet of elevation change
    adjustment = elevation_change / 3
    return round(distance + adjustment, 1)

def calculate_wind_effect(wind_speed: int, wind_direction: str, shot_direction: str) -> dict:
    """
    Calculate wind effect on shot
    Returns dict with headwind/tailwind/crosswind components
    """
    # Simplified wind effect calculation
    # TODO: Implement more sophisticated wind calculations
    return {
        'headwind': 0,
        'tailwind': 0,
        'crosswind': 0,
        'adjustment_yards': 0
    }

def get_club_distances() -> dict:
    """
    Average club distances (in yards) for reference
    These are PGA Tour averages - will need to be customized per user
    """
    return {
        'driver': 295,
        '3-wood': 265,
        '5-wood': 245,
        '3-iron': 225,
        '4-iron': 215,
        '5-iron': 205,
        '6-iron': 195,
        '7-iron': 185,
        '8-iron': 170,
        '9-iron': 155,
        'PW': 140,
        'GW': 125,
        'SW': 110,
        'LW': 90
    }
