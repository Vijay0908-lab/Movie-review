import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Usepopcorn from "./UsePopcornV3";
// import App from "./App.jsx";

import StarRating from "./StarRating";

// function Test() {
//   const [movieRating, setmovieRating] = useState(0);
//   return (
//     <div>
//       <StarRating color="blue" maxRating={10} onSetRating={setmovieRating} />
//       <p>This movies is rated {movieRating} star</p>
//     </div>
//   );
// }
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Usepopcorn />
    {/* <App /> */}
    {/* <StarRating maxRating={5} /> */}
    {/* <StarRating
      maxRating={5}
      size={24}
      color="red"
      messages={["Terrible", "Bad", "Okay", "Good", "Excellent"]}
    /> */}
    {/* <StarRating maxRating={5} size={24} color="blue" defaultRating={3} />
    <Test /> */}
  </StrictMode>
);
