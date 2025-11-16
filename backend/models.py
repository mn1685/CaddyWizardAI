"""
Data models for CaddyWizardAI
"""
from dataclasses import dataclass
from typing import Optional

@dataclass
class Location:
    """GPS location coordinates"""
    latitude: float
    longitude: float
    altitude: Optional[float] = None

@dataclass
class Shot:
    """Golf shot data"""
    distance: int  # yards
    lie: str  # fairway, rough, bunker, etc.
    club: Optional[str] = None
    result: Optional[str] = None

@dataclass
class ShotRecommendation:
    """Shot recommendation with strokes gained data"""
    recommended_club: str
    target_distance: int
    confidence: float  # 0-1
    strokes_gained_avg: float
    strategy: str  # conservative, aggressive, balanced
    notes: str

@dataclass
class WeatherConditions:
    """Weather and wind conditions"""
    wind_speed: int  # mph
    wind_direction: str  # N, NE, E, SE, S, SW, W, NW
    temperature: int  # fahrenheit
    humidity: Optional[int] = None
