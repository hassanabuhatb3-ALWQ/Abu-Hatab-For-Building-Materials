import { createContext, useState, useEffect } from "react";

export const OffersContext = createContext();

function OffersProvider({ children }) {

  const [offers, setOffers] = useState(() => {
    try {
      const savedOffers = localStorage.getItem("offers");
      return savedOffers ? JSON.parse(savedOffers) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("offers", JSON.stringify(offers));
    } catch {
      alert("Unable to save offers");
    }
  }, [offers]);

  function addOffer(newOffer) {
    setOffers((prev) => [...prev, newOffer]);
  }

  function updateOffer(updatedOffer) {
    setOffers((prev) =>
      prev.map((offer) =>
        offer.id === updatedOffer.id ? updatedOffer : offer
      )
    );
  }

  function deleteOffer(id) {
    setOffers((prev) =>
      prev.filter((offer) => offer.id !== id)
    );
  }

  return (
    <OffersContext.Provider
      value={{
        offers,
        addOffer,
        updateOffer,
        deleteOffer,
      }}
    >
      {children}
    </OffersContext.Provider>
  );
}

export default OffersProvider;