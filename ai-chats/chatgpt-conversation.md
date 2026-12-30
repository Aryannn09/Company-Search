# Write Antigravity Prompt


> Model: auto | Created: 12/29/2026, 4:26:24 PM | Updated: 12/30/2026, 7:01:56 PM

---

## Human (12/29/2026, 4:27:01 PM):

> 📎 Attachment: companies.csv (59.7 KB)

I need to build a company search website using the CSV dataset of 600 made-up companies provided by FileSure. I want the website to have an amazing, premium and professional UI that looks like a real business platform, with beautiful typography, clean layouts, perfect spacing, an attractive colour combination, smooth animations and excellent user experience. It should be fully responsive and look equally impressive on desktop, tablet and mobile. Every feature should work properly, the search should be highly accurate, filters should function correctly, and all company records should be handled without errors. I don't want any broken components, bugs, console errors or unfinished sections. Pay attention to even the smallest details and make the website polished, fast, visually impressive and production-ready.



**The main requirements are:**



People rarely type a company's name the way it's registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake.
- Show enough information to tell two similar companies apart.
- Filter by state and status.
- Make it clear when nothing matches, and what to try next.
- &#x20;Now by this prompt i want you to give me a perfect  promt so that i can give it to antigravity and the company also provided the dataset

---

## ChatGPT (12/29/2026, 4:27:01 PM):

I have checked the CSV dataset you uploaded. It contains exactly **600 company records and 7 columns**.

The dataset includes:

| Column | Information |
|---|---|
| `company_number` | Unique company registration number |
| `name` | Current company name |
| `old_name` | Previous company name (510 records are empty) |
| `state` | Registered state |
| `incorporated` | Incorporation date |
| `status` | Company status |
| `paid_up_capital_inr` | Paid-up capital in INR |

For this project, I recommend building a premium **Company Search & Discovery Platform**, rather than a basic search bar with a table.

The most important part is the search engine: even if someone types a company name incorrectly, uses an old name, enters only part of a company number, or makes spelling mistakes, the website should intelligently find the correct company.

Below is the complete prompt you can copy into **Antigravity**.

<WritingBlock id="63821" variant="standard"># MASTER BUILD PROMPT — PREMIUM COMPANY SEARCH PLATFORM

## Your Role

Act as a senior full-stack developer, UI/UX designer, search-engine engineer, and software tester.

Build a complete, premium, production-quality Company Search Website using the **600-company CSV dataset provided by FileSure**.

This is not just a basic frontend assignment. The objective is to create a professional business platform that looks and feels like a real corporate company-information search product.

**IMPORTANT: Do not just generate a plan, mockup, or frontend prototype. Actually build the complete, working website in the current project workspace.**

## 1. Understand the Dataset First

Before writing code:

1. Inspect the existing project structure and identify its current technology stack.
2. Locate and inspect the supplied `companies.csv` file.
3. Use the actual dataset as the single source of truth.
4. Do not create replacement dummy records.
5. Do not modify, remove, or invent company information.

The CSV contains 600 records with these exact columns:

- `company_number`
- `name`
- `old_name`
- `state`
- `incorporated`
- `status`
- `paid_up_capital_inr`

Handle empty `old_name` values correctly. They must not cause errors or display misleading information.

Ensure all 600 records are loaded and available for searching.

If necessary, place the CSV inside the appropriate public data directory without changing its contents.

## 2. Premium UI/UX Design

Create a visually impressive, modern corporate interface.

**Design direction:**
- Premium fintech / corporate SaaS aesthetic.
- Clean, minimal, sophisticated design.
- Professional typography with excellent readability.
- Beautiful spacing and alignment.
- Consistent border radius and subtle shadows.
- Smooth transitions and micro-interactions.
- Attractive colour palette using deep navy, white, and refined blue accents.
- Subtle background gradients where appropriate.
- Beautiful hover, focus, active and loading states.

Avoid:
- Generic templates.
- Excessive gradients.
- Too many colours.
- Unnecessary animations.
- Crowded layouts.
- Oversized empty spaces.
- Cheap-looking UI components.

The website should look like an established business intelligence platform.

## 3. Website Layout

### A. Navigation Bar

Create a professional navigation bar containing:

- Brand logo and platform name: **FileSure**
- Home
- Company Search
- About
- A professional call-to-action or search shortcut.

The navigation should be responsive, with a clean mobile menu.

### B. Hero Section

Create an attractive hero section with:

**Main heading:**
"Find the Right Company. Instantly."

**Supporting text:**
"Search 600 company records using company names, previous names, or registration numbers. Find accurate matches even when you don't remember the exact spelling."

Include:
- Large, prominent search bar.
- Search icon.
- Clear button.
- Search suggestions or helpful example queries.
- Small dataset information showing 600 companies.

Add a subtle background treatment and polished entrance animation.

### C. Search Section

This is the most important section of the entire website.

Build a powerful search interface with:

- Large search input.
- Search button.
- Clear search option.
- Search suggestions.
- Real-time search results.
- Search result count.
- Loading indicator when applicable.

Users should be able to search using:

1. Current company name.
2. Previous company name.
3. Full company registration number.
4. Partial company registration number.
5. Incomplete company names.
6. Misspelled company names.

## 4. Intelligent Search Engine — Highest Priority

Do not implement simple exact-match searching only.

Build a robust search engine that understands how people actually search for companies.

### Search capabilities

**A. Exact matching**

Prioritize exact matches for company names, old names and company numbers.

**B. Case-insensitive matching**

These should return equivalent results:

- Bluepeak Infra India Limited
- bluepeak infra india limited
- BLUEPEAK INFRA INDIA LIMITED

**C. Partial matching**

Examples:

- Bluepeak
- Bluepeak Infra
- Infra India
- U63241

Return relevant results even if the entire name or number is not entered.

**D. Typo-tolerant fuzzy matching**

Handle:
- Missing characters.
- Extra characters.
- Incorrect characters.
- Swapped characters.
- Minor spelling mistakes.
- Missing spaces.
- Different word ordering where appropriate.

For example, a slightly misspelled company name should still return the correct company when the match is sufficiently strong.

**E. Previous-name search**

Search the `old_name` column as well.

When a result matches through an old company name, clearly indicate that the match was found through its previous name.

Display both current and previous names where available.

**F. Company number search**

Company registration numbers should receive special treatment.

Support:
- Exact registration number.
- Partial registration number.
- Case-insensitive input.
- Matching without spaces or unnecessary punctuation.

### Search ranking

Implement intelligent relevance ranking.

Recommended priority:

1. Exact company number.
2. Exact current company name.
3. Exact previous company name.
4. Current company name beginning with the query.
5. Previous company name beginning with the query.
6. Strong partial matches.
7. Fuzzy spelling matches.

Use a reliable fuzzy-search library such as Fuse.js if suitable for the existing project.

Configure its threshold and field weights carefully.

Do not allow weak fuzzy matches to flood the results with unrelated companies.

Show the most relevant matches first.

## 5. Search Filters

Create a professional filter sidebar on desktop and a responsive filter drawer on mobile.

Implement the following filters:

### State Filter
- Display available states dynamically from the CSV.
- Allow selecting one or multiple states.
- Provide a clear-all option.

### Company Status Filter
- Display available statuses dynamically.
- Allow selecting one or multiple statuses.
- Do not hardcode status values if they can be extracted from the dataset.

### Combined filtering

Search and filters must work together.

For example:
- Search for "Trading".
- Select Maharashtra.
- Select Active.

Only show records that satisfy all selected conditions.

Changing or clearing filters must update the results immediately.

Also display the number of matching companies.

## 6. Search Results Design

Display search results in a premium, professional layout.

Use clean company cards or a well-designed responsive table.

Each result must provide enough information to distinguish similar companies.

Display:

- Company name.
- Company registration number.
- Previous company name, if available.
- State.
- Incorporation date.
- Company status.
- Paid-up capital.

Make company names visually prominent.

Use clear status badges:
- Active.
- Strike Off.
- Other statuses found in the dataset.

Use appropriate neutral and meaningful status colours.

When the search matches an old name, show a small label such as "Matched previous name".

When the search matches a company number, make the relevant registration number easy to identify.

### Result interactions

- Clicking a company opens its detailed profile.
- Provide a clear way to return to search results.
- Maintain search and filter state when navigating back.
- Add subtle hover effects.
- Make all interactive elements functional.

## 7. Company Detail Page

Create a dedicated company details view for each record.

Include:

**Company Overview**
- Current company name.
- Registration number.
- Current status.

**Registration Information**
- Previous company name.
- State.
- Incorporation date.

**Financial Information**
- Paid-up capital displayed in Indian Rupees.
- Use Indian number formatting, for example ₹1,50,00,000.

Use a premium information-card layout with clear labels, icons and appropriate spacing.

If a previous name is unavailable, display "No previous name recorded" instead of an empty value or undefined.

All information must come directly from the corresponding CSV record.

## 8. Empty States and Error Handling

This section is extremely important.

### No results found

When nothing matches, display an attractive empty state.

Heading:
"No companies found"

Supporting message:
"We couldn't find a company matching your search."

Provide useful suggestions:
- Check the spelling.
- Try a shorter company name.
- Search using the company registration number.
- Try a previous company name.
- Remove some filters.

Include a clear-search and clear-filters action.

### Data loading errors

If the CSV cannot load:
- Show a clear error message.
- Provide a retry option.
- Do not show an empty results page as if loading succeeded.

### Invalid data

Handle:
- Missing optional values.
- Empty previous names.
- Duplicate records, if any.
- Invalid dates.
- Unexpected status values.
- Missing or malformed company numbers.

Never let one malformed record crash the entire application.

Do not silently alter the original data.

## 9. Additional Professional Features

Implement these features where appropriate:

- Sort by company name.
- Sort by incorporation date.
- Sort by paid-up capital.
- Sort by company status.
- Pagination or efficient result loading.
- Results-per-page selector.
- Total company count.
- Active filter indicators.
- Clear-all-filters button.
- Search query highlighting.
- Responsive company detail view.

Avoid unnecessary features that make the interface complicated.

## 10. Responsive Design

The website must work beautifully on:

- Desktop.
- Laptop.
- Tablet.
- Mobile phones.

Requirements:

- No horizontal overflow.
- No overlapping components.
- Properly sized typography.
- Responsive navigation.
- Mobile-friendly search input.
- Filters accessible through a drawer.
- Company information readable on small screens.
- Buttons and controls with comfortable touch targets.

Test different viewport sizes.

## 11. Technical Requirements

Respect the existing project's technology stack. Do not unnecessarily replace or rebuild the entire project.

Use clean, maintainable, modular code.

Recommended approach, if compatible with the existing project:

- React.
- TypeScript.
- Tailwind CSS.
- Fuse.js for fuzzy search.
- Lucide icons.
- A reliable CSV parsing library.

These are recommendations, not reasons to replace an existing working stack.

### Data requirements

- Load the actual 600 records.
- Parse CSV values correctly.
- Handle missing old names.
- Preserve company numbers as strings.
- Preserve date values correctly.
- Format capital values only for display.
- Never lose leading zeros or modify registration numbers.
- Avoid unnecessary repeated parsing.
- Keep search responsive and efficient.

For this dataset, a client-side search implementation is acceptable if properly optimized.

Do not create fake API calls or pretend the application has a live government database connection.

Clearly treat the supplied companies as dataset records, not independently verified official company information.

## 12. Performance and Accessibility

Ensure:

- Fast initial loading.
- Efficient search and filtering.
- Minimal unnecessary re-rendering.
- Smooth animations without excessive resource usage.
- Semantic HTML.
- Keyboard-accessible search and filters.
- Visible focus states.
- Proper form labels.
- Accessible status indicators.
- Sufficient colour contrast.
- Appropriate loading and error feedback.

## 13. Testing and Quality Assurance

Do not finish after the website merely looks good.

Run the application and test every important feature.

### Dataset tests
- Exactly 600 records loaded.
- All required columns mapped correctly.
- No records silently lost.
- Empty old names handled correctly.

### Search tests
- Exact company-name search.
- Partial company-name search.
- Previous company-name search.
- Exact company-number search.
- Partial company-number search.
- Case-insensitive search.
- Typo-tolerant search.
- Empty search input.
- No-result search.

### Filter tests
- State filtering.
- Status filtering.
- Multiple filters together.
- Search combined with filters.
- Clearing individual filters.
- Clearing all filters.

### Interface tests
- Company detail navigation.
- Back navigation.
- Sorting.
- Pagination.
- Mobile navigation.
- Responsive filters.
- Empty states.
- Error states.

### Final checks

- Run the project's build command.
- Fix all build errors.
- Fix all TypeScript errors.
- Fix all console errors and warnings caused by the application.
- Fix broken imports and missing dependencies.
- Check for broken buttons and non-functional controls.
- Verify all 600 records are accessible.
- Ensure there are no unfinished sections or placeholder components.

Do not claim that tests passed unless you actually ran them.

## 14. Final Design Expectations

The final website should feel like a professional commercial product.

Pay special attention to:

- Typography hierarchy.
- Spacing consistency.
- Button design.
- Search-bar styling.
- Result-card design.
- Filter alignment.
- Status badges.
- Hover animations.
- Loading skeletons.
- Empty-state illustrations or graphics.
- Mobile experience.
- Consistent visual language.

The result should be polished enough to demonstrate as a professional portfolio project.

## 15. Execution Instructions

Follow this exact execution process:

1. Inspect the existing project and CSV dataset.
2. Understand the data structure.
3. Plan the component architecture.
4. Implement the complete UI.
5. Implement the actual search engine.
6. Implement filters and sorting.
7. Implement company detail views.
8. Connect every component to the real dataset.
9. Test all features.
10. Fix errors and polish the UI.
11. Run the final production build.
12. Start the application and verify it works.

**IMPORTANT FINAL INSTRUCTIONS:**

- Do not stop after creating the homepage.
- Do not use hardcoded sample company results.
- Do not use fake search functionality.
- Do not leave buttons that do nothing.
- Do not ignore the CSV structure.
- Do not remove existing working functionality.
- Do not ask me to manually write the company records.
- Do not just explain how to build the project.
- Make reasonable technical decisions independently.
- If something fails, investigate and fix it rather than hiding the error.

**Final objective: Build a beautiful, intelligent, accurate, fully functional and responsive FileSure Company Search Platform using the actual 600-company CSV dataset.**</WritingBlock>

## My recommendation before you run it

1. Open your project in Antigravity.
2. Make sure the `companies.csv` file is available inside the project workspace. If it isn't, copy the uploaded FileSure CSV into the project.
3. Paste the complete prompt into Antigravity's Agent mode.
4. Allow it to inspect the project, install required dependencies and implement the website.
5. Once it finishes, ask it to run the testing and quality-assurance checks specified in the prompt.

**One important thing:** Don't accept a website just because the homepage looks attractive. Test searches using company numbers, old names, spelling mistakes and combined state/status filters. That's what will make this project genuinely impressive.

You can also keep the master prompt as a reusable project specification:

{@body const [isOpen,setIsOpen] = DIL.useState(false)}
<box border radius="lg" padding={3} gap={2}>
  <row align="center" justify="between" gap={2}>
    <box flex="1" gap={1}>
      **FileSure — Company Search Platform**
      <text color="secondary" size="xs">Complete Antigravity development specification and implementation requirements.</text>
    </box>
    <row align="center" gap={2} wrap="nowrap">
      <popover open={isOpen}>
        <popover-trigger onClick={()=>setIsOpen(v=>!v)}>
          <box border radius="full" padding={{x:3,y:2}}>
            <text weight="medium" size="sm">{isOpen?"Close":"Open"}</text>
          </box>
        </popover-trigger>
        <popover-content align="end" side="bottom">
          <box width="560px" maxHeight="85%" gap={0}>
            <row align="center" justify="between" padding={3}>
              **Project specification**
              <button label="Dismiss" color="secondary" variant="ghost" size="sm" onClick={()=>setIsOpen(false)}><icon name="x"/></button>
            </row>
            <box id="filesure-prompt-share" padding={3} gap={2} scrollable maxHeight="600px">
              **FileSure — Premium Company Search Platform**

              Build a complete, responsive company search platform using the supplied 600-record `companies.csv` dataset.

              **Dataset schema:** `company_number`, `name`, `old_name`, `state`, `incorporated`, `status`, `paid_up_capital_inr`.

              **Design:** Create a premium corporate SaaS interface using sophisticated typography, deep navy, white and blue accents, consistent spacing, polished cards, subtle animations and responsive layouts.

              **Core functionality:**
              1. Search current company names.
              2. Search previous company names.
              3. Search exact and partial company registration numbers.
              4. Support spelling mistakes, missing characters, extra characters and different capitalisation.
              5. Rank results by relevance, prioritising exact matches.
              6. Filter by state and company status, including combined filters.
              7. Display company name, registration number, previous name, state, incorporation date, status and paid-up capital.
              8. Provide individual company detail pages.
              9. Support sorting, pagination and search-result highlighting.
              10. Provide helpful empty, loading and error states.

              **Search engine:** Use Fuse.js or an appropriate fuzzy-search solution. Configure field weights and thresholds to avoid irrelevant results. Handle previous-name matches explicitly.

              **Data integrity:** Load all 600 actual CSV records. Never substitute dummy data. Handle empty previous names, malformed optional fields and unexpected values. Keep company numbers as strings and preserve the original data. Format capital using Indian currency notation.

              **Technology:** Inspect the existing project first. Preserve its working stack. React, TypeScript, Tailwind CSS and Fuse.js are recommended only if appropriate.

              **Quality assurance:** Test exact, partial, typo-tolerant, previous-name and company-number searches; combined filters; sorting; pagination; detail navigation; responsive layouts; loading and error handling. Run the actual build and fix errors.

              **Execution:** Implement the entire working application, not just a homepage or mockup. Connect every component to the real dataset. No fake results, dead buttons, placeholder sections or untested claims. Verify the final application runs successfully.
            </box>
          </box>
        </popover-content>
      </popover>
      <button color="primary" size="sm" onClick={()=>GenUI.share({kind:"region",targetId:"filesure-prompt-share"})}>
        <icon name="share" size="sm"/> Share
      </button>
    </row>
  </row>
</box>

My biggest recommendation: make the **intelligent fuzzy search** the centrepiece of this project. That's the feature that will distinguish it from an ordinary company-directory website.

---

## Human (12/30/2026, 7:01:22 PM):

## The task: build a company search

People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

&#x20;I WANT TEST THIS THINGS

---

## ChatGPT (12/30/2026, 7:01:45 PM):

Perfect. Let's test your website against the **actual FileSure CSV dataset**, not random examples.

I have identified specific company records from your 600-company dataset. Use the following test cases to check whether Antigravity has implemented everything correctly.

# FileSure website testing checklist

## 1. Company name search

<badge color="success">Test 1 — Exact search</badge>

Enter:

`Bluepeak Infra India Limited`

Expected result:

<box border radius="lg" padding={3} gap={2}>
  **Bluepeak Infra India Limited**
  <row align="center" justify="between">
    <text color="secondary" size="xs">U26441RJ1988PLC100137</text>
    <badge color="success">Active</badge>
  </row>
  <text color="secondary" size="sm">Rajasthan</text>
  <text color="secondary" size="xs">Incorporated: 18 March 1988</text>
  <text color="secondary" size="xs">Paid-up capital: ₹15,00,000</text>
</box>

Pass if the correct company appears at the top.

## 2. Partial name search

<badge color="success">Test 2</badge>

Enter:

`Bluepeak`

Expected:
- 25 matching company records.
- Different Bluepeak companies should appear.
- Results should show their full names, registration numbers, states and statuses.

## 3. Spelling mistake search

<badge color="success">Test 3 — Fuzzy search</badge>

Try these inputs one by one:

| Search input | Expected behaviour |
|---|---|
| `Bluepeak Infra India Limted` | Find Bluepeak Infra India Limited |
| `Bluepeak Infr India Limited` | Find the correct company |
| `Bluepeak Infra` | Show relevant partial matches |
| `bluepeak infra india limited` | Find the exact company |

Pass if minor spelling mistakes don't prevent the correct company from appearing.

## 4. Previous company name search

<badge color="success">Test 4 — Old name</badge>

Enter:

`Everline Foods Pvt Ltd`

Expected result:

<box border radius="lg" padding={3} gap={2}>
  **Quillon Agro India Private Limited**
  <badge color="success">Active</badge>
  <text color="secondary" size="xs">Registration: U91543WB1991PTC100411</text>
  **Previous name:** Everline Foods Pvt Ltd
  **State:** West Bengal
  **Incorporated:** 4 October 1991
  <badge color="info">Matched previous name</badge>
</box>

Pass if it displays the current company name and clearly indicates that the match came from the previous name.

## 5. Company registration number search

<badge color="success">Test 5</badge>

Try:

- `U26441RJ1988PLC100137`
- `U26441`
- `u26441`

Expected: All three should find the Bluepeak Infra India Limited record.

## 6. Similar company identification

<badge color="success">Test 6</badge>

Enter:

`Bluepeak Electricals Private Limited`

Expected: Exactly two records.

| Company | Registration number | State | Status |
|---|---|---|---|
| Bluepeak Electricals Private Limited | U78052DL2020PTC108494 | Delhi | Active |
| Bluepeak Electricals Private Limited | U41446RJ1996PTC110823 | Rajasthan | Amalgamated |

Pass if both appear and the user can distinguish them.

## 7. State and status filters

<badge color="success">Test 7</badge>

First, clear the search input.

Test these combinations:

| State | Status | Expected records |
|---|---|---:|
| Maharashtra | Active | 32 |
| Rajasthan | Active | Check against CSV |
| Maharashtra | Strike Off | Check against CSV |
| Delhi | Amalgamated | Check against CSV |

Pass if the results update correctly.

## 8. Search + filters together

<badge color="success">Test 8 — Important</badge>

Perform these actions:

1. Search `Bluepeak`.
2. Select state `Maharashtra`.
3. Select status `Active`.

Expected result:

<box border radius="lg" padding={3} gap={2}>
  <row align="center" justify="between">
    **1 matching company**
    <badge color="success">Correct result</badge>
  </row>
  **Bluepeak Chemicals Private Limited**
  <text color="secondary" size="xs">U61825MH1991PTC101233</text>
  Maharashtra · Active
</box>

Pass if exactly this company remains.

## 9. No results found

<badge color="success">Test 9</badge>

Enter:

`zzzznotacompany`

Expected:
- No matching companies.
- Clear "No companies found" message.
- Spelling suggestions.
- Suggestion to try a shorter name or registration number.
- Clear search button.

Pass if the website doesn't show unrelated companies.

## 10. Final functionality checks

Also test these:

- [ ] Search works when input is empty.
- [ ] Clear search resets results.
- [ ] Clear filters resets all filters.
- [ ] State and status filters work independently.
- [ ] Multiple filters work together.
- [ ] Sorting works.
- [ ] Pagination works.
- [ ] Company details open correctly.
- [ ] Back navigation preserves search and filters.
- [ ] All 600 records are loaded.
- [ ] No console errors.
- [ ] Mobile layout works properly.

---

# Give this testing prompt to Antigravity

After your website is built, paste this prompt into Antigravity Agent mode. It instructs the agent to test the actual implementation, not just inspect the code.

<WritingBlock id="63822" variant="standard"># FILESURE — COMPLETE FUNCTIONAL TESTING AND BUG FIXING

Act as a senior QA engineer and full-stack testing engineer.

I have completed the FileSure Company Search Website using the supplied CSV dataset of 600 companies.

Now I want you to perform a complete functional testing process.

**Do not redesign the website unnecessarily. Focus on testing, finding bugs, fixing them and verifying the actual functionality.**

## 1. Dataset validation

Verify:
- Exactly 600 company records are loaded.
- All seven CSV columns are correctly mapped.
- Previous company names are searchable.
- Empty old_name values do not cause errors.
- Company registration numbers remain unchanged.
- No records are accidentally duplicated or lost during parsing.

## 2. Execute these search tests

Test each query:

1. `Bluepeak Infra India Limited`
2. `Bluepeak`
3. `Bluepeak Infra India Limted`
4. `Bluepeak Infr India Limited`
5. `Everline Foods Pvt Ltd`
6. `U26441RJ1988PLC100137`
7. `U26441`
8. `bluepeak infra india limited`
9. `Bluepeak Electricals Private Limited`
10. `zzzznotacompany`

Verify that:
- Exact matches work.
- Partial matches work.
- Fuzzy spelling matches work.
- Previous company name matches work.
- Company number matches work.
- Case-insensitive search works.
- Similar companies are distinguishable.
- No-result searches display helpful suggestions.

## 3. Verify expected results

Check these specific cases against the original CSV:

**Test A:** `Everline Foods Pvt Ltd`

Expected current company: Quillon Agro India Private Limited.

Expected registration number: U91543WB1991PTC100411.

Expected state: West Bengal.

The interface should indicate that this match came from the previous company name.

**Test B:** `Bluepeak Electricals Private Limited`

Expected two records:

- U78052DL2020PTC108494 — Delhi — Active.
- U41446RJ1996PTC110823 — Rajasthan — Amalgamated.

Both records must appear.

**Test C:** `Bluepeak` + Maharashtra + Active.

Expected exactly one record:

Bluepeak Chemicals Private Limited.

Registration number: U61825MH1991PTC101233.

**Test D:** Maharashtra + Active without a search query.

Expected 32 records.

## 4. Filter testing

Test:
- State filter independently.
- Status filter independently.
- Multiple state and status combinations.
- Search combined with filters.
- Removing one filter.
- Clearing all filters.

Verify result counts against the original CSV.

## 5. UI testing

Check:
- Search bar.
- Search button.
- Clear button.
- Filter dropdowns.
- Filter drawer on mobile.
- Sorting.
- Pagination.
- Company detail pages.
- Back navigation.
- Empty states.
- Loading states.
- Error states.

Every button and interactive element must work.

## 6. Responsive testing

Test at:
- 1440px desktop.
- 1024px laptop/tablet.
- 768px tablet.
- 390px mobile.
- 320px small mobile.

Check for overlapping content, horizontal scrolling, broken cards and unreadable text.

## 7. Bug fixing

If any test fails:
1. Identify the root cause.
2. Fix the actual issue.
3. Rerun the failed test.
4. Check that the fix has not broken another feature.

Do not hide errors or weaken the search engine just to make a test pass.

## 8. Final QA report

At the end, provide a report containing:

- Total tests executed.
- Tests passed.
- Tests failed.
- Bugs discovered.
- Bugs fixed.
- Any remaining issues.
- Dataset validation result.
- Production build result.

**Important:** Actually execute the tests in the running application wherever possible. Do not simply claim that the functionality works by reading the source code.

Your goal is to make the FileSure Company Search Website accurate, stable, responsive and ready for demonstration.</WritingBlock>

**My suggestion:** Start with Tests 3, 4, 6 and 8. These four tests are especially important because they check whether your website is genuinely intelligent rather than just performing ordinary text matching.

---


*Exported with [AI Chat Archive](https://aichatarchive.app) · Save your Claude & ChatGPT chats*
