import google.generativeai as genai
import json
import os
import logging
from typing import Dict, Any

logger = logging.getLogger(__name__)

# Configure Gemini API
API_KEY = os.getenv("GEMINI_API_KEY")
if not API_KEY:
    logger.warning("GEMINI_API_KEY environment variable not set")

genai.configure(api_key=API_KEY) if API_KEY else None

async def generate_report(detected_issue: str) -> Dict[str, Any]:
    """
    Generate compliance report using Google Gemini LLM
    
    Args:
        detected_issue: The detected construction defect/issue
        
    Returns:
        dict: Report containing issue, risk level, violation code, and recommendation
    """
    
    # If API key is not set, return mock response
    if not API_KEY:
        return generate_mock_response(detected_issue)
    
    try:
        model = None
        for model_name in ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro"]:
            try:
                model = genai.GenerativeModel(model_name)
                break
            except Exception:
                continue

        if model is None:
            logger.warning("No Gemini model could be initialized")
            return generate_mock_response(detected_issue)
        
        prompt = f"""
You are an expert construction inspector analyzing compliance with Indian Building Standards.

A construction site inspection has detected the following issue:
"{detected_issue}"

Based on this defect, provide a JSON response with exactly these fields:
1. "issue": Brief description of the issue (same as detected)
2. "risk": Risk level as one word - "Low", "Medium", or "High"
3. "violation": Most relevant Indian Standard code (e.g., "IS 456", "IS 1786", "IS 875") that this violates
4. "recommendation": Clear actionable recommendation for remediation

Return ONLY valid JSON, no additional text.
"""
        
        response = model.generate_content(prompt)
        response_text = getattr(response, "text", "") or ""

        if not response_text:
            logger.warning("Gemini returned empty response text")
            return generate_mock_response(detected_issue)
        
        # Parse JSON response
        try:
            # Try to extract JSON from response
            import re
            json_match = re.search(r'\{.*\}', response_text, re.DOTALL)
            if json_match:
                report = json.loads(json_match.group())
            else:
                report = json.loads(response_text)
        except json.JSONDecodeError:
            logger.warning(f"Failed to parse LLM response as JSON: {response_text}")
            # Fall back to mock response
            return generate_mock_response(detected_issue)
        
        # Validate response structure
        required_fields = ["issue", "risk", "violation", "recommendation"]
        if not all(field in report for field in required_fields):
            logger.warning("LLM response missing required fields")
            return generate_mock_response(detected_issue)
        
        # Validate risk level
        if report["risk"] not in ["Low", "Medium", "High"]:
            report["risk"] = "Medium"  # Default to Medium if invalid
        
        return report
        
    except Exception as e:
        logger.error(f"Error calling Gemini API: {str(e)}")
        # Fall back to mock response on error
        return generate_mock_response(detected_issue)


def generate_mock_response(detected_issue: str) -> Dict[str, Any]:
    """
    Generate mock compliance report (for testing without API key)
    
    Args:
        detected_issue: The detected construction defect/issue
        
    Returns:
        dict: Mock report
    """
    import random
    
    risk_levels = ["Low", "Medium", "High"]
    is_codes = ["IS 456", "IS 1786", "IS 875", "IS 9013", "IS 800"]
    
    recommendations = {
        "Low": "Schedule inspection and monitor the area for any changes.",
        "Medium": "Plan corrective measures and conduct detailed assessment within 2 weeks.",
        "High": "Immediate remediation required. Halt work in the affected area until repair is completed.",
    }
    
    risk = random.choice(risk_levels)
    
    return {
        "issue": detected_issue,
        "risk": risk,
        "violation": random.choice(is_codes),
        "recommendation": recommendations[risk],
    }
