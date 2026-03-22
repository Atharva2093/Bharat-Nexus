import random

# Predefined pool of construction defects
DEFECT_POOL = [
    "Crack in concrete beam",
    "Welding issue - insufficient penetration",
    "Rebar exposure - corrosion risk",
    "Surface spalling on concrete",
    "Poorly compacted concrete",
    "Misalignment of structural elements",
    "Water seepage through cracks",
    "Inadequate concrete cover for rebar",
]

def detect_defects() -> str:
    """
    Mock defect detection function
    Randomly selects a defect from the predefined pool
    
    Returns:
        str: Detected defect/issue
    """
    issue = random.choice(DEFECT_POOL)
    return issue
