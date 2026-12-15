import { useContext } from "react";
import { OffersContext } from "../context/OffersContext";

function useOffers() {
  return useContext(OffersContext);
}

export default useOffers;