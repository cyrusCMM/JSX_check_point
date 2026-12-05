# GOMYCODE React Components and JSX Checkpoint

A simple product-card project made with React and React-Bootstrap.

## Run in VS Code

1. Extract this ZIP and open the `GOMYCODE_Product_Card_Checkpoint` folder.
2. Open a VS Code terminal.
3. Run `npm install`.
4. Run `npm start`.
5. Open http://localhost:3000.

The project uses the Create React App (`react-scripts`) project structure. If your teacher requires you to run the generator command explicitly, run `npx create-react-app gomycode-product-card-checkpoint`, then copy the included `src` and `public` files into that newly created project and install React-Bootstrap with `npm install react-bootstrap bootstrap`.

## Assignment requirements

- `src/App.js` is the root component.
- `src/product.js` exports a JavaScript object with `name`, `price`, `description`, and `image` keys.
- `src/components/Name.js`, `Price.js`, `Description.js`, and `Image.js` each import `product` and export their component.
- `App.js` renders all four components inside a React-Bootstrap `Card`.
- Below the card it displays `Hello, Cyrus!`.
- Change `const firstName = "Cyrus";` in `App.js` to `const firstName = "";` to display `Hello, there!` and hide the illustration.
- Styling is in `src/App.css`.

Product and avatar artwork is included locally under `public`, so no external image URL is needed.
