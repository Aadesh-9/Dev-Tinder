# DevTinder Frontend

DevTinder is a developer networking app for creating profiles, discovering other developers, and managing connection requests. This repository contains the React frontend.

**Created by Aadesh Wasamkar**

## Tech stack

- React 19 and Vite
- Redux Toolkit
- Tailwind CSS and DaisyUI
- Axios for backend requests

## Run locally

1. Install Node.js (LTS).
2. Open this repository in a terminal and install its dependencies:

   ```sh
   npm install
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

4. Open the local URL printed by Vite.

The frontend currently sends API requests to the deployed backend at `https://dev-tinder-backend-z01h.onrender.com`. You can change this URL in `src/utils/constants.js` if you use another backend.

## Backend

- Deployed API: [dev-tinder-backend-z01h.onrender.com](https://dev-tinder-backend-z01h.onrender.com/)
- Backend source: [Aadesh-9/Dev-Tinder-Backend](https://github.com/Aadesh-9/Dev-Tinder-Backend)

The app uses cookie-based authentication. For a separately hosted frontend to work, the backend must allow the frontend's deployed origin and support credentialed requests/cookies.

## Build and preview

Create a production build:

```sh
npm run build
```

To preview the production build locally:

```sh
npm run preview
```

Deploy the generated `dist` folder using a static hosting provider such as Vercel or Netlify. Configure the provider to serve the app entry page for client-side routes, then allow that site's origin in the backend CORS configuration.

## Contact

- Email: [aadeshwasamkar@gmail.com](mailto:aadeshwasamkar@gmail.com)
- LinkedIn: [Aadesh Wasamkar](https://www.linkedin.com/in/aadesh-wasamkar-5a012822b)
- LeetCode: [Aadesh_9](https://leetcode.com/Aadesh_9/)
- Twitter: [@AadeshWasamkar](https://twitter.com/AadeshWasamkar)
- GitHub backend repository: [Aadesh-9/Dev-Tinder-Backend](https://github.com/Aadesh-9/Dev-Tinder-Backend)