# TestSprite AI Testing Report (MCP)

---

## 1️⃣ Document Metadata
- **Project Name:** website_poltek
- **Date:** 2026-07-31
- **Prepared by:** TestSprite AI Team / Antigravity

---

## 2️⃣ Requirement Validation Summary

### 🎯 Requirement 1: Admin Dashboard & Authentication
*Ensures that administrative users can securely log in and manage the application's data through the dashboard.*

#### Test TC001 Log in as admin and access the dashboard
- **Test Code:** [TC001_Log_in_as_admin_and_access_the_dashboard.py](./TC001_Log_in_as_admin_and_access_the_dashboard.py)
- **Status:** ⚠️ BLOCKED
- **Test Error:** The admin login page could not be reached — the UI did not render and no interactive elements were present.
- **Observations:** The page displayed a blank white screen with no interactive elements. No login form, inputs, or navigation links were visible on `/` or `/admin`.
- **Test Visualization:** [View Result](https://www.testsprite.com/dashboard/mcp/tests/7c7c24df-e30d-4788-bb19-44734b3ec914/1d5f7a5c-1800-4f30-a3ae-f175fe58590a)
- **Analysis / Findings:** Test blocked because the local Vite development server failed to respond or render the React Single Page Application (SPA). The blank screen indicates the JS bundle was not served or executed properly under the automated browser environment.

#### Test TC010 Reject invalid admin credentials
- **Test Code:** [TC010_Reject_invalid_admin_credentials.py](./TC010_Reject_invalid_admin_credentials.py)
- **Status:** ⚠️ BLOCKED
- **Test Error:** The test could not be run — the admin login UI could not be reached.
- **Observations:** The `/login` page returned an empty/blank viewport (`ERR_EMPTY_RESPONSE`).
- **Test Visualization:** [View Result](https://www.testsprite.com/dashboard/mcp/tests/7c7c24df-e30d-4788-bb19-44734b3ec914/03ba33ba-b255-49f9-ba2b-549b76285126)
- **Analysis / Findings:** Similar to TC001, the frontend server failed to serve the page, blocking authentication testing.

#### Test TC003 Add a new lecturer from the admin dashboard
- **Test Code:** [TC003_Add_a_new_lecturer_from_the_admin_dashboard.py](./TC003_Add_a_new_lecturer_from_the_admin_dashboard.py)
- **Status:** ⚠️ BLOCKED
- **Test Error:** The admin UI could not be reached — the local server did not respond on common ports/paths.
- **Observations:** The browser showed `ERR_EMPTY_RESPONSE`. No login form or admin dashboard elements were present.
- **Test Visualization:** [View Result](https://www.testsprite.com/dashboard/mcp/tests/7c7c24df-e30d-4788-bb19-44734b3ec914/5af84c0f-5939-45a0-ac98-44a208617dbd)
- **Analysis / Findings:** Test execution halted as the underlying application could not be accessed, preventing CRUD tests on Lecturer data.

#### Test TC004 Edit an existing study program from the admin dashboard
- **Test Code:** [TC004_Edit_an_existing_study_program_from_the_admin_dashboard.py](./TC004_Edit_an_existing_study_program_from_the_admin_dashboard.py)
- **Status:** ⚠️ BLOCKED
- **Test Error:** The test could not be run — the admin UI is not reachable.
- **Observations:** The page contains the message 'localhost didn’t send any data'.
- **Test Visualization:** [View Result](https://www.testsprite.com/dashboard/mcp/tests/7c7c24df-e30d-4788-bb19-44734b3ec914/dc1f61ab-c8e9-4e29-af14-568aa9f8da4d)
- **Analysis / Findings:** Connection failure to the Vite dev server on `localhost:3000`.

#### Test TC005 Delete a news item from the admin dashboard
- **Test Code:** [TC005_Delete_a_news_item_from_the_admin_dashboard.py](./TC005_Delete_a_news_item_from_the_admin_dashboard.py)
- **Status:** ⚠️ BLOCKED
- **Test Error:** The admin UI could not be reached.
- **Observations:** `ERR_EMPTY_RESPONSE` was observed when loading the dashboard.
- **Test Visualization:** [View Result](https://www.testsprite.com/dashboard/mcp/tests/7c7c24df-e30d-4788-bb19-44734b3ec914/67fcbbeb-56a5-4415-9fcf-9fd61f9ec143)
- **Analysis / Findings:** Application unresponsive.


### 🎯 Requirement 2: Public Information Access
*Ensures that public users can browse the campus profile, study programs, news, and other static pages without errors.*

#### Test TC002 Browse campus information sections from the home page
- **Test Code:** [TC002_Browse_campus_information_sections_from_the_home_page.py](./TC002_Browse_campus_information_sections_from_the_home_page.py)
- **Status:** ⚠️ BLOCKED
- **Test Error:** The public pages could not be reached — the homepage did not load.
- **Observations:** The homepage rendered a blank page with 0 interactive elements visible.
- **Test Visualization:** [View Result](https://www.testsprite.com/dashboard/mcp/tests/7c7c24df-e30d-4788-bb19-44734b3ec914/5763ef14-2c5d-48c1-9438-e0ff05b2ec0b)
- **Analysis / Findings:** The SPA did not render any of the components (Navbar, Hero, etc.) likely due to server disconnection or rendering crash in the test browser.

#### Test TC006 Open the news list and read a news item
- **Test Code:** [TC006_Open_the_news_list_and_read_a_news_item.py](./TC006_Open_the_news_list_and_read_a_news_item.py)
- **Status:** ⚠️ BLOCKED
- **Test Error:** The News section could not be reached.
- **Observations:** The page at `http://localhost:3000` remained blank.
- **Test Visualization:** [View Result](https://www.testsprite.com/dashboard/mcp/tests/7c7c24df-e30d-4788-bb19-44734b3ec914/c8db3f76-d96a-437d-99bd-13f1c71aee7b)
- **Analysis / Findings:** Unable to verify the News page due to server/SPA loading failure.

#### Test TC007 Browse lecturers and study programs from the public site
- **Test Code:** [TC007_Browse_lecturers_and_study_programs_from_the_public_site.py](./TC007_Browse_lecturers_and_study_programs_from_the_public_site.py)
- **Status:** ⚠️ BLOCKED
- **Test Error:** The public site pages could not be reached.
- **Observations:** Shows a blank white screen and 0 interactive elements.
- **Test Visualization:** [View Result](https://www.testsprite.com/dashboard/mcp/tests/7c7c24df-e30d-4788-bb19-44734b3ec914/5c8a637f-0366-494b-9190-5cbb9edbd3e5)
- **Analysis / Findings:** Unable to verify Lecturers and Study Programs list.

#### Test TC008 View the gallery items from the public site
- **Test Code:** [TC008_View_the_gallery_items_from_the_public_site.py](./TC008_View_the_gallery_items_from_the_public_site.py)
- **Status:** ⚠️ BLOCKED
- **Test Error:** The Gallery page could not be reached.
- **Observations:** Browser tab shows title 'Admin Panel — Politeknik Wahda' but no gallery UI is present (blank content area).
- **Test Visualization:** [View Result](https://www.testsprite.com/dashboard/mcp/tests/7c7c24df-e30d-4788-bb19-44734b3ec914/a580db27-4d13-4422-bb9d-e3a1c691d1a5)
- **Analysis / Findings:** The HTML template (index.html) loaded successfully since the title is present, but the React application (JS bundle) failed to mount or render, leading to a blank `div#root`.

#### Test TC009 Check PMB and contact information from the public site
- **Test Code:** [TC009_Check_PMB_and_contact_information_from_the_public_site.py](./TC009_Check_PMB_and_contact_information_from_the_public_site.py)
- **Status:** ❌ FAILED
- **Test Error:** Admissions and Contact sections were not accessible.
- **Observations:** Page is blank. Title 'Admin Panel — Politeknik Wahda' is loaded.
- **Test Visualization:** [View Result](https://www.testsprite.com/dashboard/mcp/tests/7c7c24df-e30d-4788-bb19-44734b3ec914/fd3edbd3-8b63-434c-92fe-a116cd3ab82d)
- **Analysis / Findings:** JS bundle failure or Vite dev server crash during automated testing.

---

## 3️⃣ Coverage & Matching Metrics

- **0% (0 / 10)** of tests passed
- **90% (9 / 10)** of tests blocked due to environment failure
- **10% (1 / 10)** of tests failed

| Requirement                        | Total Tests | ✅ Passed | ❌ Failed | ⚠️ Blocked |
|------------------------------------|-------------|-----------|------------|-------------|
| Admin Dashboard & Authentication   | 5           | 0         | 0          | 5           |
| Public Information Access          | 5           | 0         | 1          | 4           |
| **Total**                          | **10**      | **0**     | **1**      | **9**       |

---

## 4️⃣ Key Gaps / Risks

1. **Test Environment Instability (Vite Dev Server)**  
   All tests failed or were blocked because the frontend application failed to load. The observation that the page title (`Admin Panel — Politeknik Wahda`) loads but the content is blank indicates that `index.html` was served, but the JavaScript bundle failed to execute or fetch successfully. This is a common issue when running automated tests against the Vite development server (`npm run dev`), which is single-threaded and can crash or drop requests under the concurrent load of testing tools.
   - **Recommendation:** Switch to testing the production build. Build the project (`npm run build`) and serve it (`npm run preview` or use a static file server) before running TestSprite.

2. **Network/Binding Issues**  
   The `ERR_EMPTY_RESPONSE` error might also suggest that the Vite server is bound exclusively to `127.0.0.1` while the tests attempted to hit `localhost` (or vice-versa), which can cause networking mismatches in headless browsers.
   - **Recommendation:** Explicitly set the host binding in `vite.config.js` (`server: { host: true }`) or use `127.0.0.1` consistently for testing.

3. **Routing Mechanism (SPA State Routing)**  
   The application uses state-based routing (`activePage` in `App.jsx`) instead of URL-based routing (like React Router). While this is technically fine, it means all pages are tested against the root URL (`/`). The tests must rely heavily on clicking navigation elements to transition states. If the initial Navbar fails to load, the entire test suite is completely blocked, as observed here.
