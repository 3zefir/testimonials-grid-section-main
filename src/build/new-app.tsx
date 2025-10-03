import './new-app.css';
import {Box} from "@mui/material";
import Offer from "../assets/components/Offer.tsx";
import Team from "../assets/components/Team.tsx";
import Recommend from "../assets/components/recommend.tsx";
import Overall from "../assets/components/Overall.tsx";
import Support from "../assets/components/Support.tsx";

function App() {

  return (
    <Box className='main'>

        <Offer />
        <Team />
        <Recommend />
        <Overall />
        <Support />

    </Box>
  )
}

export default App
