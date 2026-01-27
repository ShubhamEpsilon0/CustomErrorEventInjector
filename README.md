# Custom Error Event Injector

**A Chrome extension to inject custom error events for demonstration purposes**
Developed during an Amazon internship, this utility allows users to create, preview, and inject custom error events into a webpage. It demonstrates live event dispatching while supporting a specific error reporting structure.

---

## Features

- Inject custom events into any webpage:

  - `report-error` — Add a new error with code, source ID, field ID, context, and metadata.
  - `remove-error` — Remove an error by source ID and field ID.
  - `clear-all-errors` — Clear all injected errors.

- Live **event preview**:

  - Shows the exact `window.dispatchEvent` snippet for the current form input.
  - Updates in real-time as users fill the form.

- Dynamic forms:

  - Supports arrays of key-value pairs for error context and metadata.

- Form validation using **Yup**.
- Built with **React**, **TypeScript**, **Chakra UI**, **Formik**, and **Vite**.

---

## Tech Stack

| Technology                      | Purpose                   |
| ------------------------------- | ------------------------- |
| React                           | UI components             |
| TypeScript                      | Type-safe development     |
| Chakra UI                       | Component styling         |
| Formik                          | Form state management     |
| Yup                             | Validation schema         |
| Vite                            | Build tool and dev server |
| Chrome Extensions (Manifest v3) | Extension framework       |
| react-syntax-highlighter        | Live code preview         |

---

## Project Structure

```
public/
├─ manifest.json

src/
├─ components/
│  ├─ ui/
│  │  ├─ MainScreen.tsx
│  │  ├─ EventDisplay/EventDisplay.tsx
│  │  ├─ reportErrorEventDataForm/
│  │  │  ├─ ReportErrorCustomEventDataForm.tsx
│  │  │  ├─ ContextInputComponent.tsx
│  │  │  └─ formDataSchema.ts
│  │  ├─ removeErrorEventDataForm/
│  │  │  ├─ RemoveErrorCustomEventDataForm.tsx
│  │  │  └─ formDataSchema.ts
│  │  └─ primitives/ (buttons, inputs, headers)
├─ utils/
│  └─ contentScripts.ts
└─ index.tsx
```

---

## Screenshots

> Place your screenshots in a folder like `screenshots/` in the repo. Replace the filenames below as needed.

### Main Screen

![Main Screen](screenshots/main_screen.png)

### Report Error Screen

![Report Error Screen](screenshots/report_error_screen.png)

### Remove Error Screen

![Remove Error Screen](screenshots/remove_error_screen.png)

---

## Installation

1. Clone the repository:

```bash
git clone <repo-url>
cd <repo-folder>
```

2. Install dependencies:

```bash
npm install
```

3. Build the extension:

```bash
npm run build
```

4. Load in Chrome:

- Open `chrome://extensions/`
- Enable **Developer mode** (top-right)
- Click **Load unpacked** and select the `dist` folder

---

## Usage

1. Click the extension icon in Chrome to open the popup.
2. Select an action:

   - **Report Error**: Fill in error code, source ID, field ID, optional error context, and metadata.
   - **Remove Error**: Fill in source ID and optional field ID.
   - **Clear Errors**: Clears all injected errors immediately.

3. Preview the **live event code** in the Event Display panel.
4. Click **Dispatch** to inject the event into the active webpage.

> Tip: The live code snippet can also be copied to the console for manual testing.

---

## Event Structure

### `report-error`

```ts
{
  detail: {
    errorCode: string;
    sourceId: string;
    fieldId?: string;
    errorContext?: { [key: string]: string };
    metaData?: { [key: string]: string };
    timestamp: number;
  }
}
```

### `remove-error`

```ts
{
  detail: {
    sourceId: string;
    fieldId?: string;
    timestamp: number;
  }
}
```

### `clear-all-errors`

```ts
{
  detail: {
    timestamp: number;
  }
}
```

---

## Development

- Run the dev server:

```bash
npm run dev
```

- The popup UI is served by Vite for hot-reloading.
- To see changes in Chrome, refresh the extension popup after code updates.
