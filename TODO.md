# TODO - Cross-Prediction Validation Feature

## Plan:
1. Create a cross-prediction validation service in backend
2. Update dance route to include cross-validation
3. Update mudra route to include cross-validation
4. Update posture route to include cross-validation
5. Update frontend Dance.tsx to display warnings
6. Test the implementation

## Implementation Details:
- Threshold: 30% confidence
- If current section prediction < 30%, show warning
- If another model's prediction is significantly higher (> 15% difference), show warning suggesting the correct section
- Warning format: "This appears to be a [predicted_label] - please try the [suggested_section] section"

