# User Acceptance Testing (UAT) Script

## Devil's Advocate Chatbot

**Version**: 1.0.0  
**Last Updated**: October 2025  
**Testing Environment**: Local Development (http://localhost:3001)

---

## Preconditions

### Environment Setup
- [ ] Node.js installed (v18+)
- [ ] Dependencies installed (`npm install`)
- [ ] Environment variables configured (`.env.local` with `OPENAI_API_KEY`)
- [ ] Development server running (`npm run dev`)
- [ ] Browser: Chrome/Firefox/Safari (latest stable versions)
- [ ] No browser console errors on page load

### Test Data Required
- Valid OpenAI API key with GPT-5-mini access
- Network connectivity for API calls
- Multiple browser windows/tabs for concurrent testing
- Screen reader software (NVDA/JAWS/VoiceOver) for accessibility testing

---

## Test Matrix

### Test Case 1: Initial Page Load

**Objective**: Verify the application loads correctly with proper UI elements

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 1.1 | Navigate to http://localhost:3001 | Page loads within 2 seconds | ☐ |
| 1.2 | Check header | "Devil's Advocate" logo and title visible | ☐ |
| 1.3 | Check intensity selector | Three buttons visible: Mild, Moderate, Intense | ☐ |
| 1.4 | Check default state | "Moderate" is pre-selected | ☐ |
| 1.5 | Check empty state | Welcome message with "Ready to Challenge Your Ideas?" displayed | ☐ |
| 1.6 | Check input area | Textarea with placeholder "Make a bold statement..." visible | ☐ |
| 1.7 | Check send button | Send button visible but disabled | ☐ |
| 1.8 | Check browser console | No errors or warnings | ☐ |

**Notes**: _____________________________________

---

### Test Case 2: Intensity Level - Mild

**Objective**: Verify Mild intensity produces gentle counterarguments

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 2.1 | Click "Mild" button | Button becomes active with green background | ☐ |
| 2.2 | Type: "Coffee is the best morning drink" | Text appears in input field | ☐ |
| 2.3 | Click Send or press Enter | User message appears (dark background, right-aligned) | ☐ |
| 2.4 | Wait for response | Loading indicator appears with "Thinking..." | ☐ |
| 2.5 | Check AI response tone | Response uses gentle phrases like "Have you considered...", "Another perspective might be..." | ☐ |
| 2.6 | Check response structure | Includes: acknowledgment, counter position, arguments, question | ☐ |
| 2.7 | Verify no harsh language | No strong negative language or aggressive phrasing | ☐ |

**Expected Mild Phrases**:
- "Have you considered..."
- "Another perspective might be..."
- "It's worth noting that..."

**Notes**: _____________________________________

---

### Test Case 3: Intensity Level - Moderate

**Objective**: Verify Moderate intensity produces firm but respectful counterarguments

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 3.1 | Click "Moderate" button | Button becomes active with yellow background | ☐ |
| 3.2 | Type: "Electric cars are the future of transportation" | Text appears in input field | ☐ |
| 3.3 | Click Send | User message appears correctly | ☐ |
| 3.4 | Wait for response | Loading animation displays | ☐ |
| 3.5 | Check AI response tone | Response uses firm phrases like "I disagree because...", "The evidence suggests otherwise..." | ☐ |
| 3.6 | Check response structure | Includes: acknowledgment, counter position, arguments, question | ☐ |
| 3.7 | Verify respectful tone | Challenges ideas but remains professional | ☐ |

**Expected Moderate Phrases**:
- "I disagree because..."
- "The evidence suggests otherwise..."
- "That overlooks the fact that..."

**Notes**: _____________________________________

---

### Test Case 4: Intensity Level - Intense

**Objective**: Verify Intense intensity produces strong, passionate counterarguments

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 4.1 | Click "Intense" button | Button becomes active with red background | ☐ |
| 4.2 | Type: "Social media is good for society" | Text appears in input field | ☐ |
| 4.3 | Click Send | User message appears correctly | ☐ |
| 4.4 | Wait for response | Loading animation displays | ☐ |
| 4.5 | Check AI response tone | Response uses strong phrases like "That's completely wrong because...", "Your argument fails to account for..." | ☐ |
| 4.6 | Check response structure | Includes: acknowledgment, counter position, arguments, question | ☐ |
| 4.7 | Verify no ad hominem attacks | Strong tone but attacks ideas, not the user | ☐ |

**Expected Intense Phrases**:
- "That's completely wrong because..."
- "Your argument fails to account for..."
- "This is fundamentally flawed because..."

**Notes**: _____________________________________

---

### Test Case 5: Intensity Switching

**Objective**: Verify intensity can be changed mid-conversation without losing history

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 5.1 | Start with Mild, send message | Response in mild tone | ☐ |
| 5.2 | Switch to Intense | Button state updates, previous messages remain | ☐ |
| 5.3 | Send another message | New response uses intense tone | ☐ |
| 5.4 | Switch to Moderate | Button state updates | ☐ |
| 5.5 | Send another message | New response uses moderate tone | ☐ |
| 5.6 | Check conversation history | All previous messages still visible | ☐ |

**Notes**: _____________________________________

---

### Test Case 6: Streaming Behavior

**Objective**: Verify real-time streaming of AI responses

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 6.1 | Send a message | Loading indicator appears immediately | ☐ |
| 6.2 | Observe response arrival | Text begins appearing word-by-word or chunk-by-chunk | ☐ |
| 6.3 | Check streaming smoothness | No jerky movements or layout shifts | ☐ |
| 6.4 | Verify input state during streaming | Input field is disabled, send button is disabled | ☐ |
| 6.5 | Check stop button | Stop button appears during streaming | ☐ |
| 6.6 | Wait for completion | Response completes fully, input re-enables | ☐ |

**Notes**: _____________________________________

---

### Test Case 7: Stop Functionality

**Objective**: Verify ability to stop streaming responses

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 7.1 | Send a message | Response starts streaming | ☐ |
| 7.2 | Click Stop button mid-stream | Streaming stops immediately | ☐ |
| 7.3 | Check partial response | Partial response remains visible in chat | ☐ |
| 7.4 | Check input state | Input field re-enables | ☐ |
| 7.5 | Send new message | New conversation continues normally | ☐ |

**Notes**: _____________________________________

---

### Test Case 8: Empty Input Handling

**Objective**: Verify proper handling of empty or whitespace-only input

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 8.1 | Click in input field | Field receives focus | ☐ |
| 8.2 | Leave input empty | Send button remains disabled | ☐ |
| 8.3 | Type only spaces | Send button remains disabled | ☐ |
| 8.4 | Press Enter on empty input | Nothing happens, no API call made | ☐ |
| 8.5 | Type valid text then delete all | Send button becomes disabled again | ☐ |

**Notes**: _____________________________________

---

### Test Case 9: Very Long Input

**Objective**: Verify handling of extremely long messages

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 9.1 | Type 500+ character message | Textarea auto-expands to max height (200px) | ☐ |
| 9.2 | Continue typing beyond visible area | Textarea becomes scrollable | ☐ |
| 9.3 | Send the long message | Message sends successfully | ☐ |
| 9.4 | Check message display | Long message wraps correctly in bubble (max-width 85%) | ☐ |
| 9.5 | Check AI response | AI responds appropriately to long input | ☐ |
| 9.6 | Test with 2000+ characters | System handles without crashing | ☐ |

**Test Text**: Use Lorem Ipsum or realistic long-form statement (e.g., detailed policy argument)

**Notes**: _____________________________________

---

### Test Case 10: Error Handling - Network Failure

**Objective**: Verify graceful error handling when API calls fail

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 10.1 | Disconnect network or block API | Simulate network failure | ☐ |
| 10.2 | Send a message | User message appears | ☐ |
| 10.3 | Wait for error | Error message appears with icon and "Connection Error" | ☐ |
| 10.4 | Check error styling | Red-themed error card with warning emoji | ☐ |
| 10.5 | Click "Try Again" button | Retry attempt is made | ☐ |
| 10.6 | Restore network | Retry succeeds, response appears | ☐ |

**Notes**: _____________________________________

---

### Test Case 11: Error Handling - Invalid API Key

**Objective**: Verify handling of authentication errors

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 11.1 | Set invalid API key in .env.local | Restart dev server | ☐ |
| 11.2 | Send a message | User message appears | ☐ |
| 11.3 | Wait for error | Error state displays | ☐ |
| 11.4 | Check browser console | Authentication error logged | ☐ |
| 11.5 | Restore valid API key | Restart and verify normal operation | ☐ |

**Notes**: _____________________________________

---

### Test Case 12: Rate Limiting

**Objective**: Verify behavior under rate limit conditions

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 12.1 | Send multiple messages rapidly (10+ in 30 seconds) | Each message queues properly | ☐ |
| 12.2 | Monitor response times | Responses slow but don't error | ☐ |
| 12.3 | If rate limited by OpenAI | Appropriate error message displays | ☐ |
| 12.4 | Wait 60 seconds | Service resumes normally | ☐ |

**Notes**: _____________________________________

---

### Test Case 13: Message History Persistence

**Objective**: Verify conversation maintains context

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 13.1 | Send first message | Response received | ☐ |
| 13.2 | Send follow-up referencing previous | AI response shows context awareness | ☐ |
| 13.3 | Scroll up to old messages | Previous messages remain visible | ☐ |
| 13.4 | Send 10+ messages | All messages remain in history | ☐ |
| 13.5 | Refresh page | Conversation resets (expected behavior) | ☐ |

**Notes**: _____________________________________

---

### Test Case 14: Keyboard Navigation

**Objective**: Verify full keyboard accessibility

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 14.1 | Tab from page load | Focus moves to intensity buttons | ☐ |
| 14.2 | Tab through intensity buttons | All three buttons receive focus with visible ring | ☐ |
| 14.3 | Tab to input field | Input receives focus with visible indicator | ☐ |
| 14.4 | Tab to Send button | Button receives focus with visible ring | ☐ |
| 14.5 | Type message and press Enter | Message sends without clicking | ☐ |
| 14.6 | Shift+Enter in textarea | New line created (not sending) | ☐ |
| 14.7 | Use arrow keys to select intensity | Buttons can be activated with Space/Enter | ☐ |

**Notes**: _____________________________________

---

### Test Case 15: Screen Reader Compatibility

**Objective**: Verify assistive technology support

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 15.1 | Enable screen reader | Screen reader activates | ☐ |
| 15.2 | Navigate to page | Page title announced | ☐ |
| 15.3 | Tab to intensity buttons | Button labels and states announced | ☐ |
| 15.4 | Navigate to input | Label "Make a statement to be challenged" announced | ☐ |
| 15.5 | Navigate to Send button | "Send message" and disabled state announced | ☐ |
| 15.6 | Send a message | User and AI messages announced with roles | ☐ |
| 15.7 | Check ARIA labels | All interactive elements have proper labels | ☐ |

**Screen Readers to Test**:
- NVDA (Windows)
- JAWS (Windows)
- VoiceOver (macOS/iOS)

**Notes**: _____________________________________

---

### Test Case 16: Color Contrast

**Objective**: Verify WCAG AA compliance for color contrast

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 16.1 | Check user message text on background | Contrast ratio ≥ 4.5:1 | ☐ |
| 16.2 | Check AI message text on background | Contrast ratio ≥ 4.5:1 | ☐ |
| 16.3 | Check intensity button text (active) | Contrast ratio ≥ 4.5:1 for all levels | ☐ |
| 16.4 | Check placeholder text | Contrast ratio ≥ 4.5:1 | ☐ |
| 16.5 | Check focus indicators | Visible against all backgrounds | ☐ |
| 16.6 | Check error message text | Contrast ratio ≥ 4.5:1 | ☐ |

**Tools**: Use WebAIM Contrast Checker or browser DevTools

**Notes**: _____________________________________

---

### Test Case 17: Responsive Design - Mobile (375px)

**Objective**: Verify mobile experience on small screens

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 17.1 | Resize to 375x667 (iPhone SE) | Layout adjusts without horizontal scroll | ☐ |
| 17.2 | Check header | Logo + title visible, subtitle hidden | ☐ |
| 17.3 | Check intensity buttons | Buttons fit on one line with reduced padding | ☐ |
| 17.4 | Check message bubbles | Bubbles don't exceed screen width | ☐ |
| 17.5 | Check input area | Input and send button fit comfortably | ☐ |
| 17.6 | Check send button | Shows "↑" icon instead of "Send" text | ☐ |
| 17.7 | Test typing | Virtual keyboard doesn't obscure input | ☐ |
| 17.8 | Test scrolling | Messages scroll smoothly | ☐ |

**Notes**: _____________________________________

---

### Test Case 18: Responsive Design - Tablet (768px)

**Objective**: Verify tablet experience

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 18.1 | Resize to 768x1024 (iPad) | Layout adjusts appropriately | ☐ |
| 18.2 | Check header | Full header visible with subtitle | ☐ |
| 18.3 | Check message bubbles | Appropriate max-width (75%) | ☐ |
| 18.4 | Check touch targets | All buttons ≥ 44x44px | ☐ |
| 18.5 | Test interactions | Tap targets easy to hit | ☐ |

**Notes**: _____________________________________

---

### Test Case 19: Responsive Design - Desktop (1440px+)

**Objective**: Verify desktop experience

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 19.1 | Resize to 1440x900 | Full layout visible | ☐ |
| 19.2 | Check max-width | Content constrained to max-w-4xl (896px) | ☐ |
| 19.3 | Check centering | Content centered horizontally | ☐ |
| 19.4 | Check message bubbles | Max-width 75% for readability | ☐ |
| 19.5 | Check button text | Full text labels visible | ☐ |

**Notes**: _____________________________________

---

### Test Case 20: Browser Compatibility

**Objective**: Verify cross-browser support

| Browser | Version | Load | Styling | Interactions | Pass/Fail |
|---------|---------|------|---------|--------------|-----------|
| Chrome | Latest | ☐ | ☐ | ☐ | ☐ |
| Firefox | Latest | ☐ | ☐ | ☐ | ☐ |
| Safari | Latest | ☐ | ☐ | ☐ | ☐ |
| Edge | Latest | ☐ | ☐ | ☐ | ☐ |

**Notes**: _____________________________________

---

### Test Case 21: Performance

**Objective**: Verify acceptable performance metrics

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 21.1 | Measure initial page load | < 2 seconds on broadband | ☐ |
| 21.2 | Check First Contentful Paint | < 1.5 seconds | ☐ |
| 21.3 | Send message with 30+ in history | No noticeable lag | ☐ |
| 21.4 | Check animation smoothness | 60fps for animations | ☐ |
| 21.5 | Monitor memory usage | No memory leaks after 50+ messages | ☐ |

**Tools**: Chrome DevTools Lighthouse, Performance tab

**Notes**: _____________________________________

---

### Test Case 22: Special Characters & Formatting

**Objective**: Verify handling of special input

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 22.1 | Type message with emojis: "Climate change 🌍 is serious" | Emojis display correctly | ☐ |
| 22.2 | Type message with symbols: "Money ($€¥) matters" | Symbols display correctly | ☐ |
| 22.3 | Type message with quotes: "She said 'hello'" | Quotes don't break layout | ☐ |
| 22.4 | Type message with newlines (Shift+Enter) | Multi-line message displays correctly | ☐ |
| 22.5 | Type message with HTML: "<script>alert('test')</script>" | HTML is escaped, not executed | ☐ |
| 22.6 | Type message in non-Latin script: "你好世界" | Non-Latin text displays correctly | ☐ |

**Notes**: _____________________________________

---

### Test Case 23: Edge Cases

**Objective**: Test unusual but valid scenarios

| Step | Action | Expected Result | Pass/Fail |
|------|--------|-----------------|-----------|
| 23.1 | Send message with just "a" | AI responds appropriately | ☐ |
| 23.2 | Send message with numbers only: "12345" | AI responds appropriately | ☐ |
| 23.3 | Send identical message twice | Both get unique responses | ☐ |
| 23.4 | Rapidly click intensity buttons | No errors, last click wins | ☐ |
| 23.5 | Resize window during streaming | Layout adjusts without breaking | ☐ |
| 23.6 | Navigate away and back | Page reloads cleanly | ☐ |

**Notes**: _____________________________________

---

## Regression Tests

**Run after any code changes**

- [ ] All intensity levels still produce appropriate tones
- [ ] Streaming still works correctly
- [ ] Stop functionality still works
- [ ] Mobile responsive design intact
- [ ] Keyboard navigation still functional
- [ ] No new console errors
- [ ] Animations still smooth

---

## Known Issues / Limitations

Document any known issues discovered during testing:

1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

---

## Sign-off

### Tester Information
- **Name**: _________________________________
- **Date**: _________________________________
- **Environment**: _________________________________

### Test Results Summary
- **Total Test Cases**: 23
- **Passed**: _______
- **Failed**: _______
- **Blocked**: _______
- **Not Tested**: _______

### Overall Status
☐ **Approved for Production**  
☐ **Approved with Minor Issues**  
☐ **Not Approved - Major Issues Found**

### Comments
_________________________________________________________
_________________________________________________________
_________________________________________________________

---

## Appendix

### Test Data Examples

**Mild Statements** (for gentle testing):
- "Coffee is better than tea"
- "Reading books is better than watching movies"
- "Cats make better pets than dogs"

**Moderate Statements** (for balanced testing):
- "Remote work is more productive than office work"
- "Electric cars are the future of transportation"
- "Social media has improved communication"

**Intense Statements** (for strong testing):
- "AI will replace most human jobs within 5 years"
- "Democracy is the only viable form of government"
- "Space exploration is a waste of resources"

### Useful Testing Tools

- **Contrast Checker**: https://webaim.org/resources/contrastchecker/
- **WAVE**: https://wave.webaim.org/
- **axe DevTools**: Browser extension for accessibility testing
- **Lighthouse**: Built into Chrome DevTools
- **Screen Readers**: NVDA (free), JAWS (paid), VoiceOver (Mac/iOS built-in)

---

**Document Version**: 1.0  
**Maintained By**: QA Team  
**Last Review**: October 2025

