import { Box } from "@chakra-ui/react";
import { Provider } from "./components/ui/provider";
import MainScreen from "./components/ui/MainScreen.tsx/mainScreen";

function App() {
  return (
    <Provider>
      <Box w="450px" p={4} bg={"gray.100"}>
        <MainScreen />
      </Box>
    </Provider>
  );
}

export default App;
