# ✈️ TripManager - A React SPA

TripManager is a Single Page Application built with React to help you manage your travel plans. It provides full CRUD functionality, along with powerful search, filter, and sort features, all running on the client-side with dummy data.



## Features Implemented

-   **📝 CRUD Operations**:
    -   [x] **Create**: Add new trips via a validated form.
    -   [x] **Read**: View all trips in a clean, card-based layout.
    -   [x] **Update**: Edit details of existing trips.
    -   [x] **Delete**: Remove trips with a confirmation prompt.
-   **🔍 Search & Filter**:
    -   [x] Search trips by destination name.
    -   [x] Filter trips by status (`PLANNED`, `ONGOING`, `COMPLETED`).
-   **⇅ Sorting**:
    -   [x] Sort trips by price (ascending/descending).
    -   [x] Sort trips by start date (ascending/descending).
-   **📄 Pagination**:
    -   [x] Client-side pagination to handle a large number of trips efficiently.
-   **✅ Form Validation**:
    -   [x] Robust form validation using `react-hook-form` for a great user experience.
-   **📱 Responsive Design**:
    -   [x] Fully responsive UI built with Tailwind CSS that works seamlessly on all screen sizes.
-   **📊 Dashboard Summary**:
    -   [x] An optional summary widget showing the total number of trips and the average price.

## Tech Stack

-   **Framework**: React 18+
-   **Build Tool**: Vite
-   **Routing**: React Router v6
-   **Styling**: Tailwind CSS
-   **Form Management**: React Hook Form
-   **State Management**: React Hooks (`useState`, `useMemo`)

## How to Run the Project

Follow these steps to get the application running on your local machine.

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/arsenic-art/trip-manager-app.git
    cd trip-manager-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

4.  **Open your browser:**
    Navigate to `http://localhost:5173` (or the URL provided by Vite) to see the application in action.