# Accessibility Audit Report

## 1. Website Details

- Website: National Portal of India
- URL: https://www.india.gov.in/
- Audit Date: 8 December 2026
- Tools: Chrome Lighthouse and Manual Keyboard Testing
- Standard Reference: WCAG 2.1

## 2. Objective

To identify accessibility and structural issues in a public service
website and develop an accessible full-stack prototype.

## 3. Lighthouse Results

| Website | Accessibility Score |
|---|---|
| National Portal of India | 89/100 |
| Developed Prototype | 100/100 |

## 4. Identified Issues

### Issue 1: Incorrect ARIA Hierarchy in Service Bar
- Evidence: div#topBarServiceList flagged by Lighthouse.
- Severity: High
- Impact: Incorrect interpretation by screen readers.
- Recommendation: Use appropriate ARIA parent roles.
- Owner: Frontend Developer

### Issue 2: Incorrect ARIA Hierarchy in Footer
- Evidence: footerCategoryList, footerMyGovernmentList
  and footerExploreBharatList flagged by Lighthouse.
- Severity: High
- Impact: Difficult navigation using assistive technology.
- Recommendation: Correct the semantic navigation hierarchy.
- Owner: Frontend Developer

### Issue 3: Insufficient Contrast in Service Cards
- Evidence: Central Government, State Government,
  Important Services and Information Categories cards.
- Severity: High
- Impact: Reduced readability for visually impaired users.
- Recommendation: Maintain a minimum contrast ratio
  of 4.5:1 for normal text.
- Owner: UI Designer

### Issue 4: Insufficient Contrast in Online Services
- Evidence: Online Services description text flagged
  by Lighthouse.
- Severity: High
- Impact: Difficulty reading service information.
- Recommendation: Improve foreground and background colors.
- Owner: UI Designer

### Issue 5: Invalid HTML List Structure
- Evidence: li#newsCardList and multiple footer list items
  flagged by Lighthouse.
- Severity: Medium
- Impact: Incorrect list announcements by screen readers.
- Recommendation: Place list items inside valid ul, ol
  or menu parent elements.
- Owner: Frontend Developer

These five component-level findings belong to three
failed Lighthouse audit categories.

## 5. Manual Keyboard Testing

| Test | Result |
|---|---|
| Tab Navigation | Pass |
| Visible Keyboard Focus | Pass |
| Shift + Tab Navigation | Pass |
| Enter Key Activation | Pass |

Manual testing was performed on the original website.

## 6. Prototype Accessibility Features

- Semantic HTML5 structure
- Skip-to-content navigation
- Accessible search form
- Proper input labels
- Clear text contrast
- Keyboard-friendly controls

## 7. Evidence

### Original Website Lighthouse Report

![Original Lighthouse Report](screenshots/original-lighthouse.png)

### Prototype Lighthouse Report

![Prototype Lighthouse Report](screenshots/prototype-lighthouse.png)

## 8. Conclusion

The original website achieved a Lighthouse accessibility
score of 89, while the educational prototype achieved 100.

The prototype demonstrates accessible design practices.
Lighthouse scores and limited keyboard testing do not
guarantee complete WCAG 2.1 compliance.