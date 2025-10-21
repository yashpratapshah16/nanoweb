import { caller } from "@/trpc/server";

const Home = async () => {

  const data=await caller.hello({text:"Yashpratap"})

  return ( 
    <div className=" flex h-full w-full items-center justify-center">
      {JSON.stringify(data)}
    </div>
   );
}
 
export default Home;