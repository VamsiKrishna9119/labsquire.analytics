import SingleSalesTeamView from "@/components/SalesRepresentatives/TeamWiseSalesReps/SingleSalesTeamView";
import { Suspense } from "react";

const SingleTeamDetilsPage = () => {
  return (
    <Suspense>
      <SingleSalesTeamView />
    </Suspense>
  );
};
export default SingleTeamDetilsPage;
