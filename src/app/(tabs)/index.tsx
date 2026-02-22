
//import Greeting from '../../components/Greeting';

//export default function Index() {
  //return <Greeting />;
//}


//import ProfileCard from '../../components/ProfileCard';

//export default function HomeScreen() {
  //return <ProfileCard />;
//} 

import CounterButton from "@/components/CounterButton";
import { View } from "react-native";

export default function HomeScreen() {
  return(
    <View style={{flex: 1, backgroundColor: "#fff" }}>
      <CounterButton title="Click Me1" step={1} initialValue={0}/>
      <CounterButton title="Click Me2" step={2} initialValue={0}/>
      <CounterButton title="Click Me3" step={3} initialValue={0}/>
      <CounterButton title="Click Me4" step={4} initialValue={0}/>
    </View>
  );
}
